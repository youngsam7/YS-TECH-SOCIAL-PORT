const image = (query, width = 1200, height = 900, seq = 'ys-project') => `https://readdy.ai/api/search-image?query=${encodeURIComponent(query)}&width=${width}&height=${height}&seq=${seq}&orientation=landscape`;

export const projects = [
  {
    id: 'lumen', name: 'Lumen Learning', type: 'Web application', status: 'Demo build', year: '2026',
    subtitle: 'Course platform for a small teaching studio',
    description: 'A learning workspace where the next lesson is always the loudest thing on screen — catalogue, lesson player and progress in one continuous flow.',
    role: 'Product design, front-end build', timeline: '6 weeks · design to prototype',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Progress state model'],
    image: image('Desktop monitor displaying a dark navy learning platform interface with a course catalogue, a teal progress rail and a lesson player panel, soft studio lighting on a slate desk, premium technology editorial photography, clean generous negative space', 1400, 1000, 'ys-project-lumen-01')
  },
  {
    id: 'fade', name: 'Fade & Flannel', type: 'Website', status: 'Demo build', year: '2026',
    subtitle: 'Barbershop booking site',
    description: 'Two chairs, no receptionist. The site carries the reception work: live prices, chair-by-chair hours and a booking flow that finishes in under a minute.',
    role: 'Design, build, handover', timeline: '3 weeks · design to launch',
    stack: ['Next.js', 'Tailwind CSS', 'Booking flow', 'Local SEO'],
    image: image('Laptop on a dark navy desk showing a barbershop booking website with a charcoal interface, warm amber accents and a service price list, soft directional light, shallow depth of field, premium product photography with quiet negative space', 1200, 900, 'ys-projects-barber-02')
  },
  {
    id: 'northline-ops', name: 'Northline Ops', type: 'Web application', status: 'Concept project', year: '2025',
    subtitle: 'Client portal for a two-person consultancy',
    description: 'A deliberately small workspace: what is in progress, what is waiting on the client, and the two files that matter this week.',
    role: 'Concept, information architecture, interface design', timeline: 'Product concept',
    stack: ['Concept', 'Information architecture', 'Design system'],
    image: image('Wide desktop screen showing a minimal client portal interface in dark navy with teal status markers, a single task list and small file cards, quiet studio with cool rim lighting and soft reflections', 1200, 900, 'ys-projects-northline-ops-01')
  },
  {
    id: 'bright', name: 'Bright & Tidy', type: 'Website', status: 'Demo build', year: '2026',
    subtitle: 'Home cleaning services site',
    description: 'A cleaning business sells certainty, so the page starts with exactly what gets cleaned and what it costs — then a four-question quote form.',
    role: 'Design, build, copy structure', timeline: '3 weeks · design to launch',
    stack: ['React', 'Vite', 'Quote form', 'Analytics'],
    image: image('Bright clean service website mockup on a laptop screen with a teal accented checklist and quote card, placed on a deep navy surface with soft reflections, premium technology product photography, crisp studio lighting', 1200, 900, 'ys-projects-cleaning-02')
  },
  {
    id: 'kedai', name: 'Kedai', type: 'E-commerce', status: 'Concept project', year: '2025',
    subtitle: 'Neighbourhood marketplace concept',
    description: 'A marketplace that feels like one street: each seller gets a short story and a pickup window, and the basket slides in beside the page you are already browsing.',
    role: 'Concept, product design, prototype', timeline: 'Product concept',
    stack: ['Concept', 'Product design', 'React prototype'],
    image: image('E-commerce marketplace interface on a desktop monitor with editorial product cards, a narrow side basket panel and teal action buttons on dark navy panels, studio shot with cool rim light and gentle reflections', 1200, 900, 'ys-projects-kedai-02')
  },
  {
    id: 'orbit', name: 'Orbit Supply', type: 'E-commerce', status: 'Demo build', year: '2026',
    subtitle: 'Small-catalogue storefront',
    description: 'A focused shop: twelve products, honest stock counts and a product page that answers size, shipping and returns before the buy button.',
    role: 'Design, front-end build', timeline: '4 weeks · design to prototype',
    stack: ['React', 'Storefront API', 'Variant selector', 'Cart flow'],
    image: image('Minimal product storefront on a tablet and phone side by side, dark navy product pages with teal price labels and a single cart panel, slate surface, soft studio light, premium editorial photography', 1200, 900, 'ys-projects-orbit-01')
  },
  {
    id: 'signal', name: 'Studio Signal', type: 'UI/UX concept', status: 'Concept project', year: '2025',
    subtitle: 'Daily priorities dashboard',
    description: 'One screen that answers the only question a small team asks before coffee: what needs attention today. Charts stay one click away.',
    role: 'Concept, interface design', timeline: 'Interface study',
    stack: ['Concept', 'Data layout', 'Design tokens'],
    image: image('Analytics dashboard concept on a wide monitor with a short priority list, muted teal sparklines on dark navy panels, studio photography on a slate desk with soft directional light and deep shadows', 1200, 900, 'ys-projects-signal-02')
  },
  {
    id: 'northline-brand', name: 'Northline', type: 'UI/UX concept', status: 'Concept project', year: '2025',
    subtitle: 'Identity and site system for a consultancy',
    description: 'One wordmark, one navy, one accent, and templates the founders can maintain without a designer in the loop.',
    role: 'Identity, interface direction', timeline: 'Brand and interface study',
    stack: ['Identity', 'Typography', 'Design tokens'],
    image: image('Brand identity presentation flat lay with navy business cards, folded letterhead and a small type specimen sheet, pale teal foil accents, dark slate, soft directional light, no readable text', 1200, 900, 'ys-projects-northline-brand-02')
  },
  {
    id: 'type-scale', name: 'Type Scale Lab', type: 'Experiment', status: 'Personal experiment', year: '2026',
    subtitle: 'A typography experiment in the browser',
    description: 'A small tool for comparing heading scales side by side at real reading widths, so the choice is made on screen instead of in a spec sheet.',
    role: 'Personal experiment', timeline: 'Ongoing study',
    stack: ['Experiment', 'CSS variables', 'Typography'],
    image: image('Typography experiment interface on a monitor showing three stacked text samples in different scales on dark navy panels with teal control sliders, minimal studio desk with a notebook and soft window light', 1200, 900, 'ys-projects-typescale-01')
  },
  {
    id: 'quiet-hours', name: 'Quiet Hours', type: 'Experiment', status: 'Personal experiment', year: '2025',
    subtitle: 'Reading microsite experiment',
    description: 'A one-article microsite testing how little interface an essay needs — a measure line, one progress cue and nothing else on screen.',
    role: 'Personal experiment', timeline: 'Independent study',
    stack: ['Experiment', 'Long-form layout', 'Reading rhythm'],
    image: image('Minimal long-form reading page on a monitor, dark navy background with a narrow single column of pale text and a thin teal progress line, quiet studio setting with soft low light and a ceramic cup out of focus', 1200, 900, 'ys-projects-quiet-01')
  }
];

export const posts = [
  { id: 1, category: 'Website', age: '2 days ago', status: 'Demo build', title: 'A barbershop site where the booking form gets out of the way', body: 'Fade & Flannel has two chairs and no receptionist, so the site does the reception work: live prices, chair-by-chair hours, and a form that finishes in under a minute.', image: projects[1].image, tags: ['Next.js', 'Tailwind CSS', 'Booking flow', 'Local SEO'], likes: 84 },
  { id: 2, category: 'Website', age: '5 days ago', status: 'Demo build', title: 'Bright & Tidy leads with the checklist, not the stock photo', body: 'A cleaning business sells certainty, so the page starts with exactly what gets cleaned and what it costs. The quote form asks four questions and says what happens next.', image: projects[3].image, tags: ['React', 'Quote form', 'Content structure'], likes: 61 },
  { id: 3, category: 'Ecommerce', age: '1 week ago', status: 'Concept project', title: 'Kedai: what if a marketplace felt like one street?', body: 'Instead of an endless grid, each seller gets a short story and a pickup window, and the basket slides in beside the page you are already browsing. Checkout in three steps, no redirects.', image: projects[4].image, tags: ['Concept', 'Product design', 'React prototype'], likes: 73 },
  { id: 4, category: 'Notes', age: '2 weeks ago', title: 'Three things small business sites keep getting wrong', body: 'Notes from rebuilding a handful of sites this year. None of it is about design trends.', details: ['The phone number is buried in a footer. Put it where a thumb lands, on every screen size.', 'Every page opens with a paragraph about the company instead of the thing being sold.', 'Nobody owns the content after launch, so the site quietly stops matching the business.'], tags: ['Notes', 'Small business'], likes: 132 },
  { id: 5, category: 'Notes', age: '3 weeks ago', title: 'Four ways I usually end up helping', body: 'Most enquiries fall into one of these. If yours does not, it is still worth a message.', details: ['New website — a complete site, from content and design to build and handover.', 'Redesign — for sites that look fine but are slow, confusing or hard to update.', 'Storefront — a focused shop with a clear catalogue and checkout.', 'Site care — monthly upkeep, content edits and small fixes.'], tags: ['Services', 'Process'], likes: 57 },
  { id: 6, category: 'Concepts', age: '1 month ago', title: 'Inside a two-week build, from first call to handover', body: 'Not every project runs this tightly, but this is the shape most of them take.', image: image('Overhead photograph of a designer workspace with printed wireframe sheets, a notebook with layout sketches, a pen and a laptop showing a dark interface, deep navy desk, soft directional window light, premium minimal editorial style', 1200, 750, 'ys-proc-workspace-01'), details: ['Day 1–2: A call, a look at what brings customers in today, an honest scope.', 'Day 3–5: First screen in the browser. Layout and copy settle together.', 'Day 6–9: Build, real content in place, testing on an actual phone.', 'Day 10: Handover, a short walkthrough and an edit guide.'], tags: ['Process', 'Behind the scenes'], likes: 45 }
];
