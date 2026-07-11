# Astroverse

Live, revenue-generating product: a customer pays, and gets a finished,
professionally typeset PDF report back automatically, in English or Hindi,
usually within minutes, with zero manual intervention.

**Live:** [theastroverse.in](https://theastroverse.in)

## What I own

The layer between the product and the customer: the post-purchase
pipeline, production infrastructure, deployment process, and technical SEO.
Built and shipped alongside a co-founder.

## How it works

1. A customer pays through a payment-gated surface (Razorpay, server-verified).
2. A Python worker polls Supabase for new submissions.
3. LLM-assisted analysis runs, a notebook executes, and the result is
   rendered from LaTeX to a typeset PDF.
4. The PDF uploads to storage and the customer is notified by transactional
   email, in the same language as their report, over verified DNS
   (SPF/DKIM/DMARC).
5. Every step in the chain is designed to never throw silently — a
   transient failure can't roll back a paid, already-generated report.

## Stack

Python (worker pipeline), Next.js 16, Supabase, Razorpay, Resend, Vercel.

## Notes

- Three payment-gated product surfaces, ₹399–999 pricing.
- Technical SEO built from zero: dynamic sitemap and robots.txt, Open
  Graph and JSON-LD structured data, indexed via Google Search Console.
- Two developers shipping in parallel against production, merge-master-first
  workflow, zero post-merge conflicts.
