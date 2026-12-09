"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  a11yDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";

const PROMPT = "Write a Python function that scrapes the headlines from a page.";

/** Two answers to the same prompt, as they sit side by side in a Spreed sheet. */
function SheetPreview() {
  const { resolvedTheme } = useTheme();
  // True only after hydration, so the server and first client render agree on the code theme.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const syntaxTheme = mounted && resolvedTheme === "dark" ? a11yDark : oneLight;

  return (
    <figure className="w-full overflow-hidden rounded-lg border border-border bg-card text-card-foreground">
      <div className="border-b border-border px-5 py-4">
        <p className="text-xs text-muted-foreground">Prompt</p>
        <p className="mt-1 text-sm">{PROMPT}</p>
      </div>
      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] divide-x divide-border">
        <div className="min-w-0 p-5">
          <p className="text-xs font-medium text-muted-foreground">
            Gemini 3.1 Pro
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">
            Fetch the page with <code className="font-mono text-[0.8em]">requests</code>,
            parse it with{" "}
            <code className="font-mono text-[0.8em]">BeautifulSoup</code>, and
            return the text of every <code className="font-mono text-[0.8em]">h2</code>.
            Add a timeout and check the status code before parsing.
          </p>
          <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
            Continue with Grok 4.1
          </p>
        </div>
        <div className="min-w-0 p-5">
          <p className="text-xs font-medium text-muted-foreground">GPT-5.2</p>
          <div className="mt-2 overflow-hidden text-[11px] [&_pre]:!m-0 [&_pre]:!overflow-hidden [&_pre]:!bg-transparent [&_pre]:!p-0">
            <SyntaxHighlighter
              language="python"
              style={syntaxTheme}
              customStyle={{ margin: 0, background: "transparent", fontSize: "11px" }}
            >
              {`import requests
from bs4 import BeautifulSoup

def headlines(url):
    html = requests.get(url).text
    soup = BeautifulSoup(html, "lxml")
    return [h.text for h in soup("h2")]`}
            </SyntaxHighlighter>
          </div>
          <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
            Continue with Claude Opus 4.6
          </p>
        </div>
      </div>
    </figure>
  );
}

export default function HeroPage() {
  return (
    <section className="flex min-h-[90vh] w-full items-center overflow-x-hidden py-12 text-foreground lg:py-16">
      <div className="container mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Spreed</p>
          <h1 className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Compare language models on the same prompt, side by side.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Send one prompt to GPT, Claude, Gemini and Grok at once. Each answer
            opens its own branch, so you can follow the one that works and
            change models at any point in the conversation.
          </p>

          <div className="mt-8">
            <Link href="/chat">
              <Button size="lg" className="gap-2">
                Start a conversation <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <dl className="mt-12 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium">Branches</dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                Fork any reply into a new thread and keep both.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium">Model switching</dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                Change the model mid-conversation without losing context.
              </dd>
            </div>
          </dl>
        </div>

        <div className="min-w-0">
          <SheetPreview />
        </div>
      </div>
    </section>
  );
}
