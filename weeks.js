/* =========================================================
   STUDY WEEKS  —  add each new week to the TOP of this list.
   The newest week shows first. Old weeks stay for review.
   ========================================================= */
window.STUDY_WEEKS = [

{
  id: "heme3-L15-21",
  title: "Heme 3 · Immunology",
  subtitle: "Dr. Fischer · Lectures 15–21",
  dates: "Week of Nov 30",
  examDate: "",            // e.g. "2026-12-11" → shows a countdown
  notTested: "B1 vs B2 differences, and the cytokine combinations that make T-helper cells differentiate.",

  decks: [
    { id: "ab", name: "Antibodies", emoji: "🧲", cards: [
      { q: "Which antibody is produced FIRST in a primary response?", a: "IgM" },
      { q: "IgM structure when secreted?", a: "Pentamer — 10 antigen-binding sites" },
      { q: "IgM: affinity vs avidity?", a: "Lower affinity, but HIGH avidity (10 binding sites)" },
      { q: "Does first-wave IgM undergo affinity maturation?", a: "No" },
      { q: "Best antibody at activating CLASSICAL complement?", a: "IgM" },
      { q: "Where does IgM mainly work?", a: "Bloodstream — controls blood-borne infections" },
      { q: "Most abundant antibody in serum?", a: "IgG (monomer)" },
      { q: "Only antibody that crosses the placenta?", a: "IgG — maternal IgG protects the newborn" },
      { q: "Which antibody does NK-cell ADCC?", a: "IgG" },
      { q: "IgG's 6 effector jobs?", a: "Opsonization, complement activation, neutralization, ADCC, cross-linking, immobilization / preventing adherence" },
      { q: "IgG is tied to which newborn disease + drug?", a: "Hemolytic disease of the newborn · RhoGAM" },
      { q: "IgA structure in secretions vs blood?", a: "Dimer in secretions · monomer in blood & tissues" },
      { q: "Main antibody in saliva and breast milk?", a: "IgA" },
      { q: "Does secretory dimeric IgA activate classical complement?", a: "No — it neutralizes without causing inflammation" },
      { q: "IgE mostly lives where?", a: "Bound to mast cells & basophils (very little free in serum)" },
      { q: "What happens when antigen cross-links cell-bound IgE?", a: "Degranulation → histamine release" },
      { q: "IgE fights what & causes what?", a: "Fights parasites/helminths · causes allergies (also linked to eosinophils)" },
      { q: "Where is IgD found?", a: "Membrane-bound on mature naïve B cells (very little in serum)" },
      { q: "Which two antibodies are co-expressed on mature naïve B cells?", a: "IgM and IgD (via reversible RNA splicing)" },
      { q: "Antibodies made after class switching?", a: "IgG, IgA, IgE" },
      { q: "What decides antibody CLASS and effector function?", a: "Heavy-chain constant region" },
      { q: "What decides antigen SPECIFICITY?", a: "Variable regions of the heavy AND light chains" }
    ]},
    { id: "tc", name: "T Cells", emoji: "⚔️", cards: [
      { q: "CD8 cytotoxic T cells recognize peptide on…?", a: "MHC I" },
      { q: "CD4 helper T cells recognize peptide on…?", a: "MHC II" },
      { q: "How does a CTL kill? (3 tools)", a: "Perforin makes pores · granzymes trigger apoptosis · Fas ligand triggers apoptosis" },
      { q: "TH1 fights what?", a: "Intracellular bacteria & viruses" },
      { q: "TH1 cytokines + what they do?", a: "IFN-γ → activates macrophages · IL-2 → T-cell proliferation" },
      { q: "TH2 job?", a: "B-cell activation, antibody production, class switching, parasite defense" },
      { q: "TH2 cytokines?", a: "IL-4 and IL-5 (stimulates IgE; supports mast cells, basophils, eosinophils)" },
      { q: "TH17 fights what?", a: "Extracellular bacteria and fungi" },
      { q: "TH17 key cytokine and its effect?", a: "IL-17 → induces CXCL8 (IL-8) → recruits NEUTROPHILS" },
      { q: "Tfh: what does it do?", a: "Recognizes peptide–MHC II on B cells and helps activate them — germinal centers, class switching, affinity maturation" },
      { q: "Tfh key signals?", a: "CD40L → CD40 on the B cell, plus IL-4" },
      { q: "Treg markers/cytokines?", a: "FOXP3, CD25, IL-10, TGF-β" },
      { q: "Treg job?", a: "Suppresses effector T cells, limits inflammation, maintains tolerance" },
      { q: "γδ T cell receptor?", a: "γδ TCR (not αβ) — doesn't necessarily need peptide–MHC" },
      { q: "γδ T cell job & location?", a: "Senses stressed cells, protects epithelial integrity, tissue repair · gut/mucosal tissues" },
      { q: "Naïve T cell activation needs…?", a: "Peptide–MHC recognition (signal 1) + costimulation (signal 2)" },
      { q: "Do activated effector T cells need costimulation again?", a: "No" },
      { q: "Which memory T cells reactivate WITHOUT costimulation?", a: "Memory CD8, TH1, TH2, TH17" },
      { q: "Which memory T cell is the exception?", a: "Memory Tfh — still needs dendritic-cell costimulation in secondary lymphoid tissue" },
      { q: "tTreg vs pTreg?", a: "tTreg = develops in thymus · pTreg = develops from naïve CD4 in the periphery" },
      { q: "Intraepithelial lymphocytes (IELs)?", a: "Already-activated, mainly CD8-associated, αβ or γδ, inside mucosal epithelium" }
    ]},
    { id: "co", name: "B7 & Costimulation", emoji: "🔌", cards: [
      { q: "Which cell expresses B7?", a: "Dendritic cell (the APC)" },
      { q: "Which cell expresses CD28?", a: "T cell" },
      { q: "Signal 1 for naïve T-cell activation?", a: "TCR recognizes peptide–MHC on the dendritic cell" },
      { q: "Signal 2?", a: "B7 (on DC) binds CD28 (on T cell) = costimulation" },
      { q: "Signal 1 WITHOUT signal 2 =", a: "Anergy" },
      { q: "What makes a DC increase B7?", a: "Detecting infection through receptors like TLRs" },
      { q: "Besides DCs, which professional APCs can express B7?", a: "B cells and macrophages" }
    ]},
    { id: "mu", name: "Mucosal Immunity (L20)", emoji: "🦠", cards: [
      { q: "Why does mucosal immunity favor surveillance + limited inflammation?", a: "Mucosal tissues are fragile & permeable — inflammation would interfere with their function" },
      { q: "What makes up Waldeyer's ring?", a: "The tonsils (pharyngeal/adenoid, palatine, lingual)" },
      { q: "Does tonsillectomy significantly impair immunity or lower sIgA?", a: "No" },
      { q: "3 benefits of commensal bacteria?", a: "Break down plant fiber → short-chain fatty acids · make vitamin K · compete with pathogens" },
      { q: "Intestinal macrophages (conditioned by TGF-β) are…", a: "Still phagocytic & kill pathogens, but NON-inflammatory, lack B7, not conventional APCs" },
      { q: "M cells transport which type of antigen?", a: "Particulate material (e.g., intact microbes) → LESS tolerogenic" },
      { q: "Small soluble antigens go to which cell → what outcome?", a: "CD103⁺ dendritic cells → MORE likely tolerance" },
      { q: "What do CD103⁺ DCs make, and what do they induce?", a: "TGF-β → peripheral Treg (pTreg)" },
      { q: "Inductive sites vs effector sites?", a: "Inductive = GALT, Peyer's patches · Effector = lamina propria & epithelium" },
      { q: "Chemokine receptor for homing to mucosa?", a: "CCR9" },
      { q: "Can lymphocytes activated at one mucosal site home to others?", a: "Yes" },
      { q: "Oral tolerance: local or systemic? Breakdown?", a: "Local AND systemic (food proteins) · breakdown = food allergy, celiac disease" },
      { q: "Intestinal tolerance: local or systemic? Breakdown?", a: "Localized only (commensals) · breakdown = IBD (Crohn's, ulcerative colitis)" },
      { q: "Do commensals normally breach the epithelium?", a: "No — mucus + tight junctions keep them in the lumen. If the barrier is damaged they can, causing inflammation" },
      { q: "Why is intestinal tolerance NOT systemic?", a: "Bacteria harmless in the lumen can be harmful if they get into protected tissues" }
    ]}
  ],

  quiz: [
    { q: "A patient's first exposure to a pathogen produces which antibody first?", c: ["IgG","IgM","IgA","IgE"], a: 1, why: "IgM is the first antibody in the primary response." },
    { q: "Which antibody provides protection to a newborn by crossing the placenta?", c: ["IgA","IgM","IgG","IgD"], a: 2, why: "IgG is the only antibody that crosses the placenta." },
    { q: "A newborn is breastfed. Which antibody predominates in the milk?", c: ["IgG","IgA","IgE","IgM"], a: 1, why: "IgA predominates in breast milk and saliva." },
    { q: "Which antibody has 10 antigen-binding sites?", c: ["Dimeric IgA","Monomeric IgG","Pentameric IgM","IgE"], a: 2, why: "Pentamer × 2 sites each = 10." },
    { q: "NK cells kill an antibody-coated cell (ADCC). Which antibody?", c: ["IgE","IgM","IgA","IgG"], a: 3, why: "IgG participates in NK-cell ADCC." },
    { q: "A pollen allergen cross-links antibody on mast cells. Which antibody?", c: ["IgE","IgG","IgD","IgA"], a: 0, why: "Cross-linking cell-bound IgE → degranulation & histamine." },
    { q: "Why does secretory IgA keep mucosal responses less inflammatory?", c: ["It activates complement strongly","It's a poor opsonin and doesn't activate classical complement","It binds mast cells","It crosses the placenta"], a: 1, why: "IgA neutralizes without efficient opsonization or classical complement." },
    { q: "What determines an antibody's class?", c: ["Light-chain variable region","Heavy-chain variable region","Heavy-chain constant region","Light-chain constant region"], a: 2, why: "Heavy-chain constant region = class & effector function." },
    { q: "Intracellular infection; macrophages need activating. Which helper subset?", c: ["TH2","TH17","TH1","Treg"], a: 2, why: "TH1 → IFN-γ → macrophage activation." },
    { q: "IL-17 → CXCL8 → which cell is recruited?", c: ["Eosinophils","Neutrophils","Macrophages","Basophils"], a: 1, why: "TH17/IL-17 induces CXCL8 (IL-8), which recruits neutrophils." },
    { q: "Helminth infection with high IgE and eosinophils. Which subset is driving it?", c: ["TH1","TH2","TH17","Tfh"], a: 1, why: "TH2 (IL-4, IL-5) drives IgE and eosinophil/mast-cell responses." },
    { q: "Which cell uses CD40L → CD40 to drive germinal centers?", c: ["Treg","CD8 CTL","Tfh","γδ T cell"], a: 2, why: "Tfh gives CD40L + cytokines to B cells." },
    { q: "Which marker set identifies a Treg?", c: ["Perforin, granzyme","FOXP3, CD25","IL-17, CXCL8","CD40L, IL-4"], a: 1, why: "Tregs: FOXP3, CD25, IL-10, TGF-β." },
    { q: "Which memory T cell STILL needs costimulation to reactivate?", c: ["Memory CD8","Memory TH1","Memory Tfh","Memory TH17"], a: 2, why: "Memory Tfh is the exception." },
    { q: "B7 is on the ___ and binds ___ on the T cell.", c: ["T cell; CD40","Dendritic cell; CD28","Dendritic cell; TCR","B cell; MHC I"], a: 1, why: "B7 (DC) + CD28 (T cell) = signal 2." },
    { q: "A naïve T cell gets signal 1 without signal 2. Result?", c: ["Memory","Apoptosis of the DC","Anergy","Class switching"], a: 2, why: "No costimulation → anergy." },
    { q: "Peyer's patches are ___ sites; lamina propria is an ___ site.", c: ["Effector; inductive","Inductive; effector","Both inductive","Both effector"], a: 1, why: "GALT/Peyer's = inductive; lamina propria & epithelium = effector." },
    { q: "Small soluble food antigens reaching CD103⁺ DCs are most likely to cause…", c: ["Strong inflammation","Tolerance","IgE class switching","Neutrophil recruitment"], a: 1, why: "Soluble antigen → CD103⁺ DC → TGF-β → pTreg → tolerance." },
    { q: "Breakdown of intestinal tolerance to commensals is linked to…", c: ["Celiac disease","Food allergy","Inflammatory bowel disease","Hemolytic disease of the newborn"], a: 2, why: "Intestinal (commensal) tolerance breakdown → IBD." },
    { q: "Which describes intestinal macrophages?", c: ["Highly inflammatory APCs with lots of B7","Phagocytic but non-inflammatory, lack B7","Can't kill pathogens","Produce IgA"], a: 1, why: "TGF-β-conditioned: kill pathogens but stay quiet, no B7." },
    { q: "Which chemokine receptor directs lymphocytes to mucosa?", c: ["CCR7","CXCR4","CCR9","CD28"], a: 2, why: "CCR9 is involved in mucosal recruitment." },
    { q: "CD103⁺ DCs promote which Treg?", c: ["Thymic Treg (tTreg)","Peripheral Treg (pTreg)","Both equally","Neither"], a: 1, why: "pTregs develop in the periphery; tTregs come from the thymus." }
  ],

  tf: [
    { s: "Dimeric secretory IgA activates the classical complement pathway.", t: false, why: "It does NOT — that's why it's non-inflammatory." },
    { s: "First-wave IgM undergoes affinity maturation.", t: false, why: "First-wave IgM does not." },
    { s: "IgG is the most abundant antibody in serum.", t: true, why: "Yes — and the most versatile." },
    { s: "IgM and IgD are co-expressed on mature naïve B cells.", t: true, why: "Via reversible RNA splicing." },
    { s: "The T cell expresses B7.", t: false, why: "The DC (APC) expresses B7; the T cell expresses CD28." },
    { s: "γδ T cells always need peptide–MHC to recognize a target.", t: false, why: "Not necessarily — they sense stress molecules." },
    { s: "Tonsillectomy significantly lowers sIgA.", t: false, why: "No significant impairment or sIgA drop." },
    { s: "Oral tolerance can become systemic.", t: true, why: "Oral tolerance = local + systemic; intestinal tolerance = local only." },
    { s: "Commensal bacteria normally cross the epithelial barrier.", t: false, why: "They stay in the lumen unless the barrier is damaged." },
    { s: "CD103⁺ DCs promote thymic Treg development.", t: false, why: "They promote PERIPHERAL Tregs (pTreg)." },
    { s: "Activated effector T cells need costimulation to act.", t: false, why: "Only naïve T cells need it for initial activation." },
    { s: "IELs are already antigen-activated cells.", t: true, why: "Mainly CD8-associated, αβ or γδ." },
    { s: "TH17 cells are anti-inflammatory.", t: false, why: "TH17 is very inflammatory; Treg is the suppressor." },
    { s: "Variable regions of heavy & light chains determine antigen specificity.", t: true, why: "Constant region decides class." }
  ],

  match: [
    { name: "Antibody → Signature", pairs: [
      ["IgM","First made, pentamer"], ["IgG","Crosses placenta"], ["IgA","Saliva & breast milk"],
      ["IgE","Mast cells, allergy"], ["IgD","Naïve B cell, with IgM"] ]},
    { name: "T cell → Cytokine", pairs: [
      ["TH1","IFN-γ, IL-2"], ["TH2","IL-4, IL-5"], ["TH17","IL-17"],
      ["Treg","IL-10, TGF-β"], ["CD8 CTL","Perforin, granzymes"] ]},
    { name: "T cell → Target", pairs: [
      ["TH1","Intracellular → macrophages"], ["TH2","Parasites → B cells/IgE"], ["TH17","Extracellular bacteria/fungi → neutrophils"],
      ["Tfh","B-cell help, germinal center"], ["Treg","Suppression, tolerance"] ]},
    { name: "Mucosal terms", pairs: [
      ["M cells","Particulate → less tolerance"], ["CD103⁺ DC","Soluble → pTreg tolerance"], ["Peyer's patch","Inductive site"],
      ["Lamina propria","Effector site"], ["CCR9","Mucosal homing"], ["IBD","Intestinal tolerance broke"] ]}
  ],

  mnemonics: [
    { title: "GAMED = the 5 classes", text: "IgG · IgA · IgM · IgE · IgD" },
    { title: "IgM = \"Mom shows up first\"", text: "First antibody, Massive pentamer, 10 hands to grab, Master of complement." },
    { title: "IgG = \"Goes to the Grandbaby\"", text: "Crosses the placenta, most abundant, does it all (6 jobs + ADCC)." },
    { title: "IgA = \"Away on surfaces\"", text: "sAliva, breAst milk, guArds mucosa. Dimer = two guards at the door. Quiet — no classical complement." },
    { title: "IgE = \"Eek! Itchy & Eosinophils\"", text: "Allergies, worms, mast cells & basophils. Cross-link → degranulate → histamine." },
    { title: "IgD = \"Debut\"", text: "Sits on the naïve B cell at its debut, next to IgM." },
    { title: "1 – 2 – 17 – F – Reg", text: "TH1 → Macrophage (1 big eater) · TH2 → B cells & IgE (2 = antibody Twins) · TH17 → Neutrophils (IL-17 calls IL-8 to the gate) · Tfh → Follicle / germinal center · Treg → Regulates (chill)" },
    { title: "CTL kills with \"P-G-F\"", text: "Perforate (perforin) → Grenade (granzyme) → Final goodbye (FasL → apoptosis)." },
    { title: "\"The FOX guards the henhouse\"", text: "FOXP3 Treg keeps everyone calm with IL-10 & TGF-β (and CD25)." },
    { title: "Rule of 8 × 1 = 8, 4 × 2 = 8", text: "CD8 × MHC I = 8 · CD4 × MHC II = 8." },
    { title: "B7 lives on the \"B-ig\" cell", text: "B7 = on the APC (the Bigger presenting cell). CD28 = on the T cell. No B7 handshake → anergy." },
    { title: "Particles = Party (less tolerance)", text: "M cells grab particulate → immune party. Soluble → CD103⁺ DC → TGF-β → pTreg → 'Sorry, no party.'" },
    { title: "Oral = Overall, Intestinal = In-place", text: "Oral tolerance can go systemic (food → allergy, celiac). Intestinal tolerance stays local (commensals → IBD)." }
  ],

  songs: [
    { title: "The Antibody Lullaby", tune: "Twinkle, Twinkle, Little Star", lyrics:
`I-g-M comes first to play,
Pentamer with ten ways to stay,
Complement's his favorite friend,
Blood-borne bugs he will defend.
I-g-M shows up first in line,
Big, low-affinity, high avid-time!

I-g-G is most around,
Through the placenta, baby's crowned,
ADCC with NK pals,
Opsonize and neutralize, gals!
RhoGAM, newborn, that's the G,
Most abundant in the sea!` },
    { title: "Old MacFischer Had Some T's", tune: "Old MacDonald Had a Farm", lyrics:
`Old MacFischer had some T's, T-H-1-2-17!
And on that farm he had a TH1, T-H-1-2-17!
With an IFN-gamma here, macrophage there,
Intracellular bugs beware!

And on that farm he had a TH2,
With IL-4 here, IL-5 there,
IgE and parasites everywhere!

And on that farm he had a TH17,
With IL-17 here, CXCL8 there,
Neutrophils fly through the air!

And on that farm he had a Treg,
FOXP3 here, IL-10 there,
TGF-beta — calm everywhere!` },
    { title: "Row Row Row Your T", tune: "Row, Row, Row Your Boat", lyrics:
`B7 on the D-C,
CD28 on T,
Signal one is MHC,
Signal two's the key!

No two? Anergy!
Sleepy, sleepy T,
TLRs see infection,
Then B7 rises — whee!` },
    { title: "Gut Feeling (rap)", tune: "Your own beat — tap the 🥁 button", lyrics:
`Yo, the gut is fragile, so we keep it chill,
Surveillance on constant, inflammation nil.
Peyer's patch induces, lamina propria acts,
CCR9 brings the crew back to the mucosal tracts.

M cells grab the particles — party, not tolerant,
Soluble to CD103, TGF-β, pTreg dominant.
Macrophages in the gut? They eat but don't fight loud,
No B7, no APC, TGF-β keeps 'em proud.

IgA's a dimer, guarding at the gate,
No complement, no opsonin, keeps the lining straight.
Oral tolerance goes system-wide — celiac, allergies,
Intestinal stays local — if it breaks, that's IBD!` }
  ],

  traps: [
    { title: "TH1 vs TH17", text: "TH1 → macrophages → INTRACELLULAR. TH17 → neutrophils → EXTRACELLULAR bacteria & fungi." },
    { title: "TH2 vs Tfh", text: "Both help antibodies, but Tfh directly touches the antigen-presenting B cell (CD40L) and runs the germinal center." },
    { title: "Treg vs TH17", text: "Treg suppresses inflammation. TH17 cranks it up with neutrophils." },
    { title: "Memory Tfh vs other memory T cells", text: "Memory Tfh still needs costimulation. Memory CD8, TH1, TH2, TH17 don't." },
    { title: "Oral vs Intestinal tolerance", text: "Oral → systemic, food → allergy/celiac. Intestinal → local, commensals → IBD." },
    { title: "M cells vs CD103⁺ DCs", text: "M cells = particulate = less tolerance. CD103⁺ DCs = small soluble = more tolerance." },
    { title: "tTreg vs pTreg", text: "CD103⁺ DCs make PERIPHERAL Tregs. Thymic Tregs come from thymic selection." }
  ]
}

];
