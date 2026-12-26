"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useAccessibility } from "@/context/AccessibilityContext";
import { Language } from "@/lib/languages";

const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "CODE",
  "PRE",
  "TEXTAREA",
  "INPUT",
  "SELECT",
  "OPTION",
  "SVG",
]);

const HAS_LETTER_REGEX = /\p{L}/u;
const CLIENT_CACHE_LIMIT = 5000;

export function PageTranslator() {
  const { lang, setIsTranslating } = useAccessibility();
  const pathname = usePathname();

  const originalTextMap = useRef(new WeakMap<Text, string>());
  const lastWrittenMap = useRef(new WeakMap<Text, string>());
  const clientCache = useRef(new Map<string, string>());
  const isApplyingRef = useRef(false);
  const activeRunIdRef = useRef(0);

  useEffect(() => {
    const runId = ++activeRunIdRef.current;

    const getSourceText = (node: Text): string => {
      const current = node.nodeValue ?? "";
      const lastWritten = lastWrittenMap.current.get(node);
      if (!originalTextMap.current.has(node) || (lastWritten !== undefined && current !== lastWritten)) {
        originalTextMap.current.set(node, current);
      }
      return originalTextMap.current.get(node) ?? current;
    };

    const collectTextNodes = (): Text[] => {
      if (typeof document === "undefined" || !document.body) return [];
      const nodes: Text[] = [];
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode(node) {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            if (SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
            if (parent.closest('[data-no-translate="true"]')) {
              return NodeFilter.FILTER_REJECT;
            }
            const text = node.nodeValue?.trim() ?? "";
            if (text.length < 2 || !HAS_LETTER_REGEX.test(text)) {
              return NodeFilter.FILTER_SKIP;
            }
            return NodeFilter.FILTER_ACCEPT;
          },
        }
      );

      let current = walker.nextNode();
      while (current) {
        nodes.push(current as Text);
        current = walker.nextNode();
      }
      return nodes;
    };

    const applyText = (node: Text, newText: string) => {
      if (node.nodeValue === newText) return;
      lastWrittenMap.current.set(node, newText);
      node.nodeValue = newText;
    };

    const restoreEnglish = () => {
      isApplyingRef.current = true;
      try {
        const nodes = collectTextNodes();
        for (const node of nodes) {
          const original = originalTextMap.current.get(node);
          const lastWritten = lastWrittenMap.current.get(node);
          if (original !== undefined && node.nodeValue === lastWritten) {
            lastWrittenMap.current.set(node, original);
            node.nodeValue = original;
          }
        }
      } finally {
        isApplyingRef.current = false;
        setIsTranslating(false);
      }
    };

    const translatePage = async (targetLang: Language) => {
      if (targetLang === "en") {
        restoreEnglish();
        return;
      }

      const nodes = collectTextNodes();
      if (nodes.length === 0) {
        setIsTranslating(false);
        return;
      }

      const uncachedTexts: string[] = [];
      const seenUncached = new Set<string>();

      isApplyingRef.current = true;
      try {
        for (const node of nodes) {
          const source = getSourceText(node);
          const trimmed = source.trim();
          if (!trimmed) continue;

          const cacheKey = `${targetLang}:${trimmed}`;
          const cached = clientCache.current.get(cacheKey);
          if (cached !== undefined) {
            const leading = source.match(/^\s*/)?.[0] ?? "";
            const trailing = source.match(/\s*$/)?.[0] ?? "";
            applyText(node, `${leading}${cached}${trailing}`);
          } else if (!seenUncached.has(trimmed)) {
            seenUncached.add(trimmed);
            uncachedTexts.push(trimmed);
          }
        }
      } finally {
        isApplyingRef.current = false;
      }

      if (uncachedTexts.length === 0) {
        setIsTranslating(false);
        return;
      }

      setIsTranslating(true);
      try {
        // Send in chunks of 100 to respect backend limit
        for (let i = 0; i < uncachedTexts.length; i += 100) {
          if (activeRunIdRef.current !== runId) return;
          const chunk = uncachedTexts.slice(i, i + 100);

          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              sourceLanguage: "en",
              targetLanguage: targetLang,
              texts: chunk,
            }),
          });

          if (!res.ok) continue;
          const json = (await res.json()) as {
            ok?: boolean;
            data?: { translations?: string[] };
          };
          const translations = json?.data?.translations ?? [];

          chunk.forEach((src, idx) => {
            const translated = translations[idx] ?? src;
            if (clientCache.current.size >= CLIENT_CACHE_LIMIT) {
              const firstKey = clientCache.current.keys().next().value;
              if (firstKey !== undefined) {
                clientCache.current.delete(firstKey);
              }
            }
            clientCache.current.set(`${targetLang}:${src}`, translated);
          });
        }

        if (activeRunIdRef.current !== runId) return;

        // Apply newly cached translations to current DOM nodes
        const latestNodes = collectTextNodes();
        isApplyingRef.current = true;
        try {
          for (const node of latestNodes) {
            const source = getSourceText(node);
            const trimmed = source.trim();
            if (!trimmed) continue;
            const translated = clientCache.current.get(`${targetLang}:${trimmed}`);
            if (translated !== undefined) {
              const leading = source.match(/^\s*/)?.[0] ?? "";
              const trailing = source.match(/\s*$/)?.[0] ?? "";
              applyText(node, `${leading}${translated}${trailing}`);
            }
          }
        } finally {
          isApplyingRef.current = false;
        }
      } catch (err) {
        console.error("[PageTranslator] Translation error:", err);
      } finally {
        if (activeRunIdRef.current === runId) {
          setIsTranslating(false);
        }
      }
    };

    void translatePage(lang);

    if (lang === "en") {
      return;
    }

    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const observer = new MutationObserver(() => {
      if (isApplyingRef.current) return;
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        if (activeRunIdRef.current === runId) {
          void translatePage(lang);
        }
      }, 250);
    });

    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      observer.disconnect();
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, [lang, pathname, setIsTranslating]);

  return null;
}
