// =========================================================================
// CENTRAL BRAND CONFIG, SCENES & HOTSPOT CONTENT
// Edit this file to rebrand, change contact details, or swap photos.
// =========================================================================

const BRAND_CONFIG = {
  name: "Aspect Civil Works",
  phone: "+91 98480 12345",
  email: "hello@aspectcivilworks.com",
  city: "Hyderabad, Telangana"
};

const SCENES = {
  living: {
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=90",
    hotspots: ["living"]
  },
  kitchen: {
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=90",
    hotspots: ["kitchen"]
  },
  villa: {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=90",
    hotspots: ["villa"]
  }
};

const HOTSPOTS_DATA = {
  structure: {
    tag: "Turnkey Construction",
    title: "ISO-Certified Structural Engineering",
    html: `
      <p>Every column, beam, and slab is engineered to IS-codes using Grade-A materials—backed by our <strong class="text-white">10-Year Structural Warranty</strong> and <strong class="text-white">On-Time Handover Pledge</strong>.</p>
      <div class="grid grid-cols-2 gap-2.5 pt-1">
        <div class="bg-white/5 border border-white/10 rounded-xl p-3">
          <div class="text-xl font-heading font-extrabold text-brass">12+ Yrs</div>
          <div class="text-[11px] text-slate-400">Experience</div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-3">
          <div class="text-xl font-heading font-extrabold text-brass">1.5M+</div>
          <div class="text-[11px] text-slate-400">Sq. Ft. Delivered</div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-3">
          <div class="text-xl font-heading font-extrabold text-brass">400+</div>
          <div class="text-[11px] text-slate-400">Quality Checks</div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-3">
          <div class="text-xl font-heading font-extrabold text-brass">10 Yrs</div>
          <div class="text-[11px] text-slate-400">Structural Warranty</div>
        </div>
      </div>
      <div class="bg-white/5 border border-white/10 rounded-xl p-3.5 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-brass">Trusted Brand Partners</div>
        <div class="flex flex-wrap gap-1.5 text-[10px] font-semibold text-slate-200">
          <span class="px-2 py-1 rounded bg-white/10">ULTRATECH</span>
          <span class="px-2 py-1 rounded bg-white/10">TATA TISCON</span>
          <span class="px-2 py-1 rounded bg-white/10">ASIAN PAINTS</span>
          <span class="px-2 py-1 rounded bg-white/10">JAQUAR</span>
          <span class="px-2 py-1 rounded bg-white/10">SAINT-GOBAIN</span>
          <span class="px-2 py-1 rounded bg-white/10">KOHLER</span>
        </div>
      </div>
    `
  },
  living: {
    label: "Interiors & Why Us",
    tag: "Residential Interiors",
    title: "Bespoke Living & Why Choose Us",
    coords: { living: [52, 62] },
    compactCoords: { living: [54, 59] },
    html: `
      <p>Warm lighting, Italian marble flooring, custom woodwork, and acoustic wall paneling—designed in photorealistic 3D before a single brick is laid.</p>
      <div class="bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs space-y-2.5">
        <div class="font-bold text-brass uppercase tracking-wider text-[10px]">Aspect Civil Works vs. Traditional Contractors</div>
        <div class="flex justify-between pb-1.5 border-b border-white/10"><span class="text-slate-400">Pricing</span><span class="text-emerald-400 font-semibold">Fixed-Price BOQ</span></div>
        <div class="flex justify-between pb-1.5 border-b border-white/10"><span class="text-slate-400">Timeline</span><span class="text-emerald-400 font-semibold">Delay Penalty Clause</span></div>
        <div class="flex justify-between pb-1.5 border-b border-white/10"><span class="text-slate-400">Design</span><span class="text-emerald-400 font-semibold">Full 3D Walkthrough</span></div>
        <div class="flex justify-between"><span class="text-slate-400">Warranty</span><span class="text-emerald-400 font-semibold">10-Yr Structural</span></div>
      </div>
    `
  },
  kitchen: {
    label: "Services & 4-Step Process",
    tag: "Precision Fit-Out",
    title: "Services & Transparent Process",
    coords: { kitchen: [58, 56] },
    compactCoords: { kitchen: [59, 50] },
    html: `
      <div class="space-y-2 text-xs">
        <div class="font-bold text-brass uppercase tracking-wider text-[10px]">Core Offerings</div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-2.5"><strong class="text-white">Turnkey Civil Construction</strong> — Villas, apartments &amp; commercial builds.</div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-2.5"><strong class="text-white">Commercial &amp; Residential Interiors</strong> — Modular kitchens, offices &amp; finishes.</div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-2.5"><strong class="text-white">Custom Architectural Design</strong> — Vastu plans, 3D elevations &amp; walkthroughs.</div>
      </div>
      <div class="space-y-1.5 text-xs pt-2 border-t border-white/10">
        <div class="font-bold text-brass uppercase tracking-wider text-[10px]">4-Step Process</div>
        <p class="text-slate-300"><strong class="text-white">01. Consultation &amp; Audit:</strong> Feasibility &amp; budget planning.</p>
        <p class="text-slate-300"><strong class="text-white">02. 3D Design &amp; Fixed Quote:</strong> Locked BOQ, zero hidden costs.</p>
        <p class="text-slate-300"><strong class="text-white">03. ISO-Certified Execution:</strong> 400+ checks &amp; weekly updates.</p>
        <p class="text-slate-300"><strong class="text-white">04. On-Time Handover:</strong> Deep clean &amp; 10-year warranty.</p>
      </div>
    `
  },
  villa: {
    label: "Plan Your Villa",
    tag: "Before Your Consultation",
    title: "Villa Planning Checklist",
    coords: { villa: [44, 54] },
    compactCoords: { villa: [48, 48] },
    html: `
      <p>Gather these details before your first consultation so the design team can discuss what fits your site, budget, and timeline.</p>
      <ul class="space-y-2">
        <li class="bg-white/5 border border-white/10 rounded-xl p-3"><strong class="text-white">Plot and access.</strong> Note the location, plot dimensions, road access, and any survey or site photos you have.</li>
        <li class="bg-white/5 border border-white/10 rounded-xl p-3"><strong class="text-white">Rooms and outdoor space.</strong> List your must-have rooms and priorities such as daylight, privacy, parking, or a garden.</li>
        <li class="bg-white/5 border border-white/10 rounded-xl p-3"><strong class="text-white">Budget and timing.</strong> Bring a working budget range, your target move-in date, and any deadlines that affect construction.</li>
      </ul>
    `
  },
  reviews: {
    tag: "Verified Stories",
    title: "Projects & Client Satisfaction",
    html: `
      <div class="space-y-3">
        <div class="grid grid-cols-2 gap-2">
          <div class="rounded-xl overflow-hidden border border-white/10">
            <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=400&q=80" alt="Courtyard Villa" class="w-full h-20 object-cover" />
            <div class="p-2 bg-white/5 text-[10px] font-semibold">The Courtyard Villa</div>
          </div>
          <div class="rounded-xl overflow-hidden border border-white/10">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80" alt="Vertex Tech Hub" class="w-full h-20 object-cover" />
            <div class="p-2 bg-white/5 text-[10px] font-semibold">Vertex Tech Hub</div>
          </div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-3">
          <div class="text-brass text-xs mb-1">★★★★★</div>
          <p class="text-xs text-slate-200 italic">"The fixed-price BOQ and weekly WhatsApp photo updates gave us complete peace of mind. Handed over 5 days ahead of schedule."</p>
          <div class="text-[11px] font-bold text-white mt-1.5">— Rajesh &amp; Kavitha Reddy, Jubilee Hills</div>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-3">
          <div class="text-brass text-xs mb-1">★★★★★</div>
          <p class="text-xs text-slate-200 italic">"Transformed our 12,000 sq. ft. bare-shell floor into an inspiring workspace without budget overruns."</p>
          <div class="text-[11px] font-bold text-white mt-1.5">— Ananya Deshmukh, Gachibowli</div>
        </div>
      </div>
    `
  },
  contact: {
    tag: "Free Consultation",
    title: "Get a Free Quote & Site Audit",
    html: `
      <p class="text-xs text-slate-300">Share your requirements and our senior civil engineers will reach out within 24 hours with a transparent cost breakdown.</p>
      <form onsubmit="submitQuote(event)" class="space-y-2.5 pt-1">
        <input type="text" required autocomplete="name" aria-label="Full Name" placeholder="Full Name *" class="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-xs focus:border-brass outline-none" />
        <input type="text" required aria-label="Phone or Email" placeholder="Phone or Email *" class="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-xs focus:border-brass outline-none" />
        <select required aria-label="Project Type" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-white text-xs focus:border-brass outline-none">
          <option value="">Select Project Type *</option>
          <option>Turnkey Civil Construction</option>
          <option>Residential Interiors</option>
          <option>Commercial Interiors / Fit-Out</option>
          <option>Renovation &amp; Structural Work</option>
        </select>
        <button type="submit" class="w-full py-3 rounded-xl bg-brass hover:bg-brassLight text-obsidian font-bold text-xs shadow-lg transition">
          Request Free Quote &amp; Site Audit
        </button>
        <div id="miniFormMsg" class="hidden text-center text-xs text-emerald-400 font-semibold pt-1"></div>
      </form>
      <div class="text-[11px] text-slate-400 pt-2 border-t border-white/10 flex flex-col gap-1">
        <div><strong class="text-slate-200">Phone:</strong> ${BRAND_CONFIG.phone}</div>
        <div><strong class="text-slate-200">Email:</strong> ${BRAND_CONFIG.email}</div>
        <div><strong class="text-slate-200">Office:</strong> Jubilee Hills, ${BRAND_CONFIG.city}</div>
      </div>
    `
  }
};
