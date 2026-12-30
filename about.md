---
layout: about
title: About
permalink: /about/
lede: "CTO at Mizormor, in Accra. I build platforms for African markets, and I write down what I learn so the next person spends less time on it."
description: "About Peter Sowah: CTO at Mizormor, software engineer with 11+ years of experience, former lead engineer on JobsByForce, Laravel open-source maintainer and community organiser in Accra, Ghana."
---

I live in Accra, Ghana. Most of my day is PHP, Python and TypeScript, with Ruby for the things I build for myself. Laravel is where I'm most at home - I've shipped enough with it to know both why people love it and where it will bite you.

This site is where I write down the things that cost me a day to figure out: an API that needed better documentation, a permissions package that didn't expect UUID primary keys, a deploy that only failed in production. If a post saves you that day, it did its job.

### Work

I'm CTO at [Mizormor](https://mizormor.com){:target="_blank" rel="noopener"}, a trip planning and tourism business management platform for travellers touring Africa. I lead engineering: the architecture, the APIs the apps run on, and the calls about what we build ourselves and what we buy.

Before Mizormor I was lead software engineer at [Kwarleyz Group](https://kwarleyzgroup.com){:target="_blank" rel="noopener"}, where I led the team that built [JobsByForce](https://jobsbyforce.ai){:target="_blank" rel="noopener"} - a hiring platform built for African talent markets.

JobsByForce matches candidates to roles on embeddings rather than keyword search, and crawls listings across Nigeria, Kenya, Ghana, South Africa, Egypt and Algeria. There is an AI assistant on both sides of the hire: one that walks a candidate through applying, and a multi-agent system that takes an employer from writing the job post to grading the screening answers. Applications carry their own state machine, escrow and payments included.

It runs on Supabase and Deno edge functions, with a Next.js front end that also ships as a mobile build. Most of the interesting problems were in the matching - deciding what a good match actually is, in a market where job titles mean different things in different countries.

Alongside it I built internal tools for the group: Watchtower, which watches uptime, SSL certificates, DNS and domain expiry across our domains and alerts on Slack and Telegram, and OmniPulse, which turns hotel trial balances arriving by email into journal entries in QuickBooks Online without anyone retyping them.

Since 2022 I've also led full-stack development at Craft Education on HUNU, a clinical session-reporting platform on Laravel and Filament. The interesting part there is that it has to work offline: sessions are logged in a PWA with an IndexedDB outbox and sync when the connection comes back. It also writes personalised learning plans from parents' assessments, using OpenAI.

Before that I spent two years on contract at Float, a cloud accounting product, where I ran a phased migration from Symfony to Ruby on Rails without taking it down. At Walulel I led a nine-person team through three product launches, including WaPatron, a geospatial app, and a geo-fencing SaaS for gated estates.

Earlier, I worked on payments at [expressPay](https://expresspaygh.com){:target="_blank" rel="noopener"}: mobile money, cards, and bill payments for utilities across Ghana. While there I supervised the team that built Ghana's national Business Operating Permit platform for the Ministry of Local Government.

I started out in 2014 at Clickonate, writing APIs for Android apps, and then spent three years at The Cobalt Partners building custom software for clients like Vodafone Ghana and 3News. That's where I brought in GitLab CI and cut our deploy time by nearly three quarters. Along the way I built an e-learning platform for the Bank of Kigali on contract.

I studied Computer Science at the University of Ghana. The full history, with dates, is in my [resume]({{ site.data.author.resume | relative_url }}){:download=""}.

### Open source

I maintain a handful of small packages, mostly Laravel and a couple of Ruby gems: a [Cashier driver for RevenueCat](https://github.com/petersowah/laravel-cashier-revenue-cat){:target="_blank" rel="noopener"}, a [CLI that scaffolds new Laravel projects](https://github.com/petersowah/laravel-buddy){:target="_blank" rel="noopener"}, and tools for dumping factory data to CSV or Excel. They all started as something I needed twice.

### Community

I do community work with the GaDangme people of Greater Accra - the language, and the culture it carries. Ga is spoken less by each generation in the city that is named for it, and that is a solvable problem.

Most of what I know as an engineer came from someone else being generous with their time, so this is the cheapest way I have to pay that back.

### Away from the screen

Mostly family. Otherwise it's catching up with friends over a few drinks and a few rounds of pool. I'm also trying to work out more - trying being the honest word there.
