---
title: "Notes on Reasoning, Verification, and Writing"
description: "A starter post introducing this space for research notes, mathematical derivations, and experiments on AI agents and verification."
date: 2026-12-03
tags: ["research-notes", "verification", "agents"]
lang: "en"
draft: true
---

This is a starter post in `src/content/blog/welcome-notes.md`. Replace or edit it whenever you are ready to publish your own essays, paper walkthroughs, or research memos.

## Why keep a research blog?

Formal papers compress months of false starts, ablation intuitions, and open questions into eight pages. A personal blog leaves room for the intermediate artifacts that are often most useful to other researchers: negative results, concrete failure trajectories, and lightweight derivations.

## Math and code support out of the box

Because much of my work touches mathematical reasoning and formal verification, this blog renders LaTeX formulas at build time via KaTeX—with zero external CDN requests—and highlights code blocks in both light and dark themes.

For example, consider a simple verifier-guided refinement objective over reasoning trajectories $\tau$:

$$
\pi^* = \arg\max_{\pi} \; \mathbb{E}_{\tau \sim \pi(\cdot \mid x)} \Big[ V(x, \tau) - \beta \, D_{\mathrm{KL}}\!\left(\pi(\tau \mid x) \,\|\, \pi_0(\tau \mid x)\right) \Big]
$$

And structured code snippets (including Python and Lean) automatically receive keyboard-accessible scroll regions and copy buttons:

```python
def verify_and_revise(problem: str, max_rounds: int = 4) -> str:
    """Sketch of a reasoner-verifier loop with persistent strategic state."""
    strategy = "decompose_and_check"
    for _ in range(max_rounds):
        candidate = propose_proof(problem, strategy=strategy)
        verdict, feedback = verify(problem, candidate)
        if verdict:
            return candidate
        strategy = update_meta_strategy(strategy, feedback)
    raise RuntimeError("No verified proof found within budget.")
```

> **Tip for authoring:** Drop any new `.md` file into `src/content/blog/`, set `draft: false` (or omit `draft`), and rebuild. Bilingual posts are supported by setting `lang: "zh-CN"` or `lang: "en"` in the frontmatter.
