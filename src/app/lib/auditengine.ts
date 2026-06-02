// src/lib/auditEngine.ts

import { pricing } from "../data/pricing";

export type AuditResult = {
  tool: string;
  currentSpend: number;
  recommendedSpend: number;
  monthlySavings: number;
  annualSavings: number;
  action: string;
  reason: string;
};

type ToolInput = {
  tool: string;
  plan: string;
  seats: number;
  monthlyCost: number;
};

export function runAudit(
  tools: ToolInput[]
): AuditResult[] {

  const results: AuditResult[] = [];

  // OVERLAP CHECK
  const overlappingTools = tools.filter(
    (t) =>
      ["ChatGPT", "Claude", "Gemini"].includes(
        t.tool
      )
  );

  if (overlappingTools.length >= 3) {

    const totalSpend =
      overlappingTools.reduce(
        (sum, tool) =>
          sum + tool.monthlyCost,
        0
      );

    results.push({
      tool: "AI Stack Overlap",

      currentSpend:
        totalSpend,

      recommendedSpend: 40,

      monthlySavings:
        totalSpend - 40,

      annualSavings:
        (totalSpend - 40) * 12,

      action:
        "Consolidate overlapping subscriptions",

      reason:
        "You are paying for multiple general-purpose AI assistants with overlapping capabilities.",
    });
  }

  tools.forEach((tool) => {

    // CHATGPT TEAM
    if (
      tool.tool === "ChatGPT" &&
      tool.plan === "Team" 
    ) {

      const recommended =
        pricing.ChatGPT.Plus *
        tool.seats;

      results.push({
        tool: "ChatGPT",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          recommended,

        monthlySavings:
          tool.monthlyCost -
          recommended,

        annualSavings:
          (
            tool.monthlyCost -
            recommended
          ) * 12,

        action:
          "Downgrade Team → Plus",

        reason:
          "Small teams usually do not benefit from Team collaboration features.",
      });

      return;
    }

    // CHATGPT ENTERPRISE
    if (
      tool.tool === "ChatGPT" &&
      tool.plan === "Enterprise" 
    ) {

      const recommended =
        pricing.ChatGPT.Team *
        tool.seats;

      results.push({
        tool: "ChatGPT",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          recommended,

        monthlySavings:
          tool.monthlyCost -
          recommended,

        annualSavings:
          (
            tool.monthlyCost -
            recommended
          ) * 12,

        action:
          "Downgrade Enterprise → Team",

        reason:
          "Enterprise-grade compliance and admin tooling is excessive for smaller teams.",
      });

      return;
    }

    // CURSOR BUSINESS
    if (
      tool.tool === "Cursor" &&
      tool.plan === "Business" 
    ) {

      const recommended =
        pricing.Cursor.Pro *
        tool.seats;

      results.push({
        tool: "Cursor",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          recommended,

        monthlySavings:
          tool.monthlyCost -
          recommended,

        annualSavings:
          (
            tool.monthlyCost -
            recommended
          ) * 12,

        action:
          "Downgrade Business → Pro",

        reason:
          "Business collaboration features are unnecessary for very small engineering teams.",
      });

      return;
    }

    // CURSOR ENTERPRISE
    if (
      tool.tool === "Cursor" &&
      tool.plan === "Enterprise" 
    ) {

      const recommended =
        pricing.Cursor.Business *
        tool.seats;

      results.push({
        tool: "Cursor",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          recommended,

        monthlySavings:
          tool.monthlyCost -
          recommended,

        annualSavings:
          (
            tool.monthlyCost -
            recommended
          ) * 12,

        action:
          "Downgrade Enterprise → Business",

        reason:
          "Enterprise controls are unnecessary for smaller teams.",
      });

      return;
    }

    // CLAUDE MAX
    if (
      tool.tool === "Claude" &&
      tool.plan === "Max"
    ) {

      const recommended =
        pricing.Claude.Team *
        tool.seats;

      results.push({
        tool: "Claude",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          recommended,

        monthlySavings:
          tool.monthlyCost -
          recommended,

        annualSavings:
          (
            tool.monthlyCost -
            recommended
          ) * 12,

        action:
          "Switch Max → Team",

        reason:
          "Claude Max pricing is difficult to justify unless usage is extremely high.",
      });

      return;
    }

    // CLAUDE ENTERPRISE
    if (
      tool.tool === "Claude" &&
      tool.plan === "Enterprise" 
    ) {

      const recommended =
        pricing.Claude.Team *
        tool.seats;

      results.push({
        tool: "Claude",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          recommended,

        monthlySavings:
          tool.monthlyCost -
          recommended,

        annualSavings:
          (
            tool.monthlyCost -
            recommended
          ) * 12,

        action:
          "Downgrade Enterprise → Team",

        reason:
          "Enterprise governance tooling is unnecessary for smaller organizations.",
      });

      return;
    }

    // GITHUB COPILOT BUSINESS
    if (
      tool.tool === "GitHub Copilot" &&
      tool.plan === "Business" 
    ) {

      const recommended =
        pricing["GitHub Copilot"]
          .Individual;

      results.push({
        tool: "GitHub Copilot",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          recommended,

        monthlySavings:
          tool.monthlyCost -
          recommended,

        annualSavings:
          (
            tool.monthlyCost -
            recommended
          ) * 12,

        action:
          "Switch Business → Individual",

        reason:
          "Business management features are unnecessary for solo developers.",
      });

      return;
    }

    // GITHUB COPILOT ENTERPRISE
    if (
      tool.tool === "GitHub Copilot" &&
      tool.plan === "Enterprise" 
    ) {

      const recommended =
        pricing["GitHub Copilot"]
          .Business *
        tool.seats;

      results.push({
        tool: "GitHub Copilot",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          recommended,

        monthlySavings:
          tool.monthlyCost -
          recommended,

        annualSavings:
          (
            tool.monthlyCost -
            recommended
          ) * 12,

        action:
          "Downgrade Enterprise → Business",

        reason:
          "Enterprise governance tooling is excessive for smaller engineering teams.",
      });

      return;
    }

    // GEMINI ULTRA
    if (
      tool.tool === "Gemini" &&
      tool.plan === "Ultra"
    ) {

      const recommended =
        pricing.Gemini.Pro;

      results.push({
        tool: "Gemini",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          recommended,

        monthlySavings:
          tool.monthlyCost -
          recommended,

        annualSavings:
          (
            tool.monthlyCost -
            recommended
          ) * 12,

        action:
          "Downgrade Ultra → Pro",

        reason:
          "Gemini Ultra is expensive relative to actual feature usage.",
      });

      return;
    }

    // WINDSURF TEAMS
    if (
      tool.tool === "Windsurf" &&
      tool.plan === "Teams"
    ) {

      const recommended =
        pricing.Windsurf.Pro *
        tool.seats;

      results.push({
        tool: "Windsurf",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          recommended,

        monthlySavings:
          tool.monthlyCost -
          recommended,

        annualSavings:
          (
            tool.monthlyCost -
            recommended
          ) * 12,

        action:
          "Downgrade Teams → Pro",

        reason:
          "Team collaboration features are unnecessary for small groups.",
      });

      return;
    }

    // OPENAI API
    if (
      tool.tool === "OpenAI API" &&
      tool.monthlyCost > 200
    ) {

      const optimized =
        tool.monthlyCost * 0.8;

      results.push({
        tool: "OpenAI API",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          optimized,

        monthlySavings:
          tool.monthlyCost -
          optimized,

        annualSavings:
          (
            tool.monthlyCost -
            optimized
          ) * 12,

        action:
          "Optimize API usage",

        reason:
          "Caching, batching, and model routing can reduce OpenAI API costs significantly.",
      });

      return;
    }

    // ANTHROPIC API
    if (
      tool.tool === "Anthropic API" &&
      tool.monthlyCost > 200
    ) {

      const optimized =
        tool.monthlyCost * 0.8;

      results.push({
        tool: "Anthropic API",

        currentSpend:
          tool.monthlyCost,

        recommendedSpend:
          optimized,

        monthlySavings:
          tool.monthlyCost -
          optimized,

        annualSavings:
          (
            tool.monthlyCost -
            optimized
          ) * 12,

        action:
          "Optimize API usage",

        reason:
          "Prompt optimization and caching can reduce Anthropic API spend.",
      });

      return;
    }

    // DEFAULT
    results.push({
      tool: tool.tool,

      currentSpend:
        tool.monthlyCost,

      recommendedSpend:
        tool.monthlyCost,

      monthlySavings: 0,

      annualSavings: 0,

      action:
        "Keep Current Plan",

      reason:
        "Current setup appears financially efficient.",
    });

  });

  return results;
}