import React, { useState } from 'react';
import { InternalFormPageTemplate } from '../components/InternalFormPageTemplate';
import { FileText, ExternalLink, Zap, Battery, Home, ClipboardList, Droplets, Layers, Sun, Cpu, X, Download, Award } from 'lucide-react';

/* ─────────────────────────────────────────────
   SCOPED CSS — Logic Solar brand palette only
   Gold: #f9cd0d  |  Dark: #1b2a33  |  Steel: #254350
───────────────────────────────────────────── */
const adderStyles = `
  /* ── Layout shell ── */
  .ps-wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    width: 100%;
  }

  /* ── Equipment Stack Shell ── */
  .eq-stack-wrapper {
    background: #ffffff;
    border-radius: 16px;
    padding: 24px;
    border: 1px solid #e8e8e8;
    box-shadow: 0 2px 14px rgba(27, 42, 51, 0.06);
    margin-bottom: 24px;
  }

  .eq-stack-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
    margin-top: 16px;
  }

  .eq-card {
    background: #f8f9fa;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .eq-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 12px;
    border-bottom: 1px solid #e2e8f0;
    margin-bottom: 12px;
  }

  .eq-card-title {
    font-size: 13px;
    font-weight: 800;
    color: #1b2a33;
    letter-spacing: -0.01em;
  }

  .eq-badge {
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 3px 8px;
    border-radius: 999px;
    background: #e2e8f0;
    color: #334155;
  }

  .eq-badge.feoc {
    background: #dbeafe;
    color: #1e40af;
  }

  .eq-badge.domestic {
    background: #fef3c7;
    color: #92400e;
  }

  .eq-badge.suncheck {
    background: #dcfce7;
    color: #166534;
  }

  .eq-item {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 10px 12px;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .eq-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 32px;
    padding: 0 16px;
    border-radius: 9999px;
    background: #1b2a33;
    color: #ffffff;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
    flex-shrink: 0;
    border: none;
    cursor: pointer;
    transition: all 0.15s ease-in-out;
    box-shadow: 0 1px 3px rgba(27, 42, 51, 0.12);
  }

  .eq-btn:hover {
    background: #f9cd0d;
    color: #1b2a33;
    box-shadow: 0 2px 6px rgba(249, 205, 13, 0.3);
  }

  /* ── Category card ── */
  .ps-card {
    background: #ffffff;
    border-radius: 14px;
    overflow: hidden;
    border: 1px solid #e8e8e8;
    box-shadow: 0 2px 14px rgba(27, 42, 51, 0.06);
  }

  /* ── Category header ── */
  .ps-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 18px;
    background: #1b2a33;
    color: #ffffff;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }

  .ps-header-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 6px;
    background: #f9cd0d;
    color: #1b2a33;
    flex-shrink: 0;
  }

  /* ── Row ── */
  .ps-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding: 9px 18px;
    border-bottom: 1px solid #efefef;
    font-size: 13.5px;
    line-height: 1.4;
    color: #3a4a54;
    transition: background 0.12s;
  }

  .ps-row:last-child {
    border-bottom: none;
  }

  /* Zebra stripe — alternating very-light-gray */
  .ps-row:nth-child(even) {
    background: #f8f9fa;
  }

  .ps-row:nth-child(odd) {
    background: #ffffff;
  }

  .ps-name {
    flex: 1;
    min-width: 0;
  }

  .ps-note {
    display: block;
    font-size: 11px;
    color: #8a98a0;
    font-weight: 400;
    margin-top: 1px;
  }

  .ps-price {
    flex-shrink: 0;
    font-weight: 700;
    font-size: 13px;
    color: #1b2a33;
    text-align: right;
    white-space: nowrap;
  }

  /* ── Datasheet button row ── */
  .ps-datasheet-row {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 20px;
  }

  /* ── Responsive: collapse to 1 column on mobile ── */
  @media (max-width: 860px) {
    .ps-wrapper, .eq-stack-grid {
      grid-template-columns: 1fr;
    }
  }
`;

interface EquipmentSpec {
  id: string;
  type: 'Modules' | 'Inverters' | 'Storage';
  model: string;
  fullTitle: string;
  manufacturer: string;
  specSheetName: string;
  specSheetUrl: string;
  badge?: string;
  specsSummary: {
    powerOutput: string;
    efficiency: string;
    warranty: string;
    technology: string;
    dimensions?: string;
    voltage?: string;
    certifications?: string;
  };
}

interface EquipmentStackCategory {
  id: string;
  name: string;
  badge: string;
  badgeClass: string;
  description: string;
  note?: string;
  items: EquipmentSpec[];
}

const EQUIPMENT_STACKS: EquipmentStackCategory[] = [
  {
    id: 'standard',
    name: 'Standard Equipment',
    badge: 'STANDARD TIER',
    badgeClass: 'eq-badge',
    description: 'High-efficiency Tier 1 baseline equipment stack',
    items: [
      {
        id: 'maxeon405',
        type: 'Modules',
        model: 'Maxeon 405W',
        fullTitle: 'Maxeon 3 SPR-MAX3-405-BLK-R 405W',
        manufacturer: 'Maxeon',
        specSheetName: 'Maxeon 3 405-420W Datasheet',
        specSheetUrl: '/specs/maxeon-3-405-420w.pdf',
        badge: 'All-Black',
        specsSummary: {
          powerOutput: '405 Watt (STC), +5/-0% Tolerance',
          efficiency: '21.4% Module Efficiency',
          warranty: '40-Yr Product & Power with registration (otherwise 25-Yr)',
          technology: '112-Cell Monocrystalline Maxeon Gen 3',
          dimensions: '1812 × 1046 × 40 mm (21.2 kg)',
          certifications: 'UL 61730',
        },
      },
      {
        id: 'seraphim440',
        type: 'Modules',
        model: 'Seraphim 440W',
        fullTitle: 'Seraphim SRP-440-BTE-BG 440W Bifacial',
        manufacturer: 'Seraphim',
        specSheetName: 'Seraphim BTE-BG Series 435-460W Datasheet',
        specSheetUrl: '/specs/seraphim-bte-bg-435-460w.pdf',
        badge: 'TOPCon Bifacial',
        specsSummary: {
          powerOutput: '440 Watt (STC), 0/+4.99W Tolerance',
          efficiency: '22.02% Module Efficiency',
          warranty: '15-Yr Product / 30-Yr Linear (87.4% @ Yr 30)',
          technology: 'TOPCon Bifacial (80% ±5%) Dual Glass, 96 Half-Cells, Black Frame',
          dimensions: '1762 × 1134 × 30 mm (24.9 kg)',
          certifications: '5400 Pa Front / 2400 Pa Back Load',
        },
      },
      {
        id: 'iq8mc_std',
        type: 'Inverters',
        model: 'IQ8MC',
        fullTitle: 'Enphase IQ8MC Microinverter',
        manufacturer: 'Enphase Energy',
        specSheetName: 'IQ8MC-72-M-US North America Datasheet',
        specSheetUrl: '/specs/enphase-iq8mc.pdf',
        badge: '330 VA Peak',
        specsSummary: {
          powerOutput: '330 VA Peak AC Output',
          efficiency: '97.0% CEC Weighted Efficiency',
          warranty: '25-Year Industry-Leading Warranty',
          technology: 'Grid-Agile Microgrid-Forming Microinverter',
          voltage: '240 VAC Split-Phase / 208 VAC Single-Phase',
          certifications: 'UL 1741-SA / SB (IEEE 1547-2018), CA Rule 21',
        },
      },
    ],
  },
  {
    id: 'feoc',
    name: 'FEOC Equipment',
    badge: 'FEOC COMPLIANT',
    badgeClass: 'eq-badge feoc',
    description: 'Foreign Entity of Concern compliant supply chain stack',
    items: [
      {
        id: 'mission435_feoc',
        type: 'Modules',
        model: 'Mission 435W',
        fullTitle: 'Mission Solar MSX N-Type 108HC (MSX10-435HN0B) 435W',
        manufacturer: 'Mission Solar Energy',
        specSheetName: 'Mission Solar N-Type 108HC 435-445W Datasheet',
        specSheetUrl: '/specs/mission-solar-n-type-108hc-435w.pdf',
        badge: 'N-Type TOPCon',
        specsSummary: {
          powerOutput: '435 Watt (STC), 0/+3% Tolerance',
          efficiency: '22.3% Module Efficiency',
          warranty: '25-Yr Product / 30-Yr Linear (86% @ Yr 30)',
          technology: 'N-Type TOPCon Monocrystalline, 108 Half-Cells',
          dimensions: '1722 × 1134 × 35 mm (21.3 kg)',
          certifications: 'UL 61730',
        },
      },
      {
        id: 'iq8mc_feoc',
        type: 'Inverters',
        model: 'IQ8MC',
        fullTitle: 'Enphase IQ8MC Microinverter',
        manufacturer: 'Enphase Energy',
        specSheetName: 'IQ8MC-72-M-US North America Datasheet',
        specSheetUrl: '/specs/enphase-iq8mc.pdf',
        badge: '330 VA Peak',
        specsSummary: {
          powerOutput: '330 VA Peak AC Output',
          efficiency: '97.0% CEC Weighted Efficiency',
          warranty: '25-Year Industry-Leading Warranty',
          technology: 'Grid-Agile Microgrid-Forming Microinverter',
          voltage: '240 VAC Split-Phase / 208 VAC Single-Phase',
          certifications: 'UL 1741-SA / SB (IEEE 1547-2018), CA Rule 21',
        },
      },
    ],
  },
  {
    id: 'domestic',
    name: 'Domestic Equipment',
    badge: '100% DOMESTIC CONTENT',
    badgeClass: 'eq-badge domestic',
    description: 'US-manufactured stack eligible for IRA Domestic Content Adder',
    items: [
      {
        id: 'sirius450',
        type: 'Modules',
        model: 'Sirius 450',
        fullTitle: 'Sirius PV ELNSM54M-HC-N 450W',
        manufacturer: 'Sirius PV / ELIN',
        specSheetName: 'Sirius 182mm N-Type Series Module Datasheet',
        specSheetUrl: '/specs/sirius-elnsm54m-hc-n-440-465w.pdf',
        badge: 'Domestic PV',
        specsSummary: {
          powerOutput: '450 Watt (STC)',
          efficiency: '23.05% Module Efficiency',
          warranty: '25-Yr Product Guarantee / 25-Yr Linear Power',
          technology: '182mm N-Type MBB Monocrystalline PV',
          dimensions: '1722 × 1134 × 35 mm (21.5 kg)',
          certifications: 'UL 61730-1/2, IEC 61215, ISO 9001/14001',
        },
      },
      {
        id: 'iq9n_dom',
        type: 'Inverters',
        model: 'IQ9N-A-US',
        fullTitle: 'Enphase IQ9N-A-US Microinverter',
        manufacturer: 'Enphase Energy',
        specSheetName: 'IQ9N Microinverters North America Datasheet',
        specSheetUrl: '/specs/enphase-iq9n-a-us.pdf',
        badge: '427 VA',
        specsSummary: {
          powerOutput: '427 VA Max Continuous @ 240 V (405 VA @ 208 V)',
          efficiency: '97.5% CEC Weighted Efficiency',
          warranty: 'Up to 25-Year Warranty',
          technology: 'Microinverter with Integrated MC4 Connectors, for 340-580W Modules',
          voltage: '240 VAC Split-Phase / 208 VAC Single-Phase',
        },
      },
    ],
  },
  {
    id: 'suncheck',
    name: 'Suncheck Equipment',
    badge: 'SUNCHECK',
    badgeClass: 'eq-badge suncheck',
    description: 'Suncheck program equipment stack',
    note: 'With a Fox battery, the inverter is built into the PowerQ.',
    items: [
      {
        id: 'astro455_suncheck',
        type: 'Modules',
        model: 'ASTRO N7s 455',
        fullTitle: 'Astronergy ASTRO N7s CHSM48RN(DG)(BLH)/F-BH 455W Bifacial',
        manufacturer: 'Astronergy',
        specSheetName: 'ASTRO N7s Bifacial Series 440-455W Datasheet',
        specSheetUrl: '/specs/astronergy-astro-n7s-455w.pdf',
        badge: 'n-TOPCon All-Black',
        specsSummary: {
          powerOutput: '440 - 455 Watt (STC), 0/+3% Power Sorting',
          efficiency: '22.8% Max Module Efficiency',
          warranty: '25-Yr Product / 30-Yr Linear (≤1.0% Yr 1, ≤0.4% Yr 2-30)',
          technology: 'n-type TOPCon 4.0 Zero-Busbar Bifacial Dual Glass, All-Black',
          dimensions: '1762 × 1134 × 30 mm (24.5 kg)',
          certifications: 'BloombergNEF Tier 1, 6000 Pa Front / 4000 Pa Back Load',
        },
      },
      {
        id: 'foxh1_suncheck',
        type: 'Inverters',
        model: 'Fox ESS H1',
        fullTitle: 'Fox ESS H1 Split-Phase Hybrid Inverter (H1-3.8-US to H1-11.4-US)',
        manufacturer: 'Fox ESS',
        specSheetName: 'US Series H1 / AC1 Datasheet V4.2',
        specSheetUrl: '/specs/fox-ess-h1-us.pdf',
        badge: '3.8-11.4 kW',
        specsSummary: {
          powerOutput: '3.8 / 5.7 / 7.6 / 9.6 / 11.4 kW Rated Output',
          efficiency: '97.0% CEC / 97.6% Max Efficiency',
          warranty: '12.5-Year Warranty',
          technology: 'Split-Phase Hybrid String Inverter, 2-3 MPPT, Type 4X Outdoor',
          voltage: '120 / 240 VAC Split-Phase Backup',
          certifications: 'UL 1741 SA/SB, IEEE 1547-2018, Rule 21',
        },
      },
      {
        id: 'powerq_suncheck',
        type: 'Storage',
        model: 'PowerQ AIO',
        fullTitle: 'Fox ESS PowerQ All-In-One Residential Energy Storage System',
        manufacturer: 'Fox ESS',
        specSheetName: 'US PowerQ AIO Datasheet V1.5',
        specSheetUrl: '/specs/fox-ess-powerq-aio.pdf',
        badge: 'Up to 80kWh',
        specsSummary: {
          powerOutput: '3.8 - 11.4 kW Rated Output, up to 80 kWh Backup Capacity',
          efficiency: '97.0% CEC / 97.6% Max Efficiency',
          warranty: '12.5-Year Warranty',
          technology: 'Modular All-In-One Hybrid ESS, LFP (LiFePO4), NEMA Type 4X Outdoor',
          voltage: '120 / 240 VAC Split-Phase Backup',
          certifications: 'UL 9540, UL 1741 SA/SB, IEEE 1547-2018, Rule 21',
        },
      },
    ],
  },
];

/* ─────────────────────────────────────────────
   DATA — four categorized sections
───────────────────────────────────────────── */
const categories = [
  {
    id: 'electrical',
    icon: <Zap size={14} strokeWidth={2.5} />,
    label: 'Electrical & Upgrades',
    items: [
      { name: 'Main Panel Upgrade', price: '$3,500' },
      { name: 'Full Service Upgrade', price: '$5,000' },
      { name: 'Manual Transfer Switch', price: '$1,500' },
      { name: 'Meter Combination', price: '$3,000' },
      { name: 'Meter Relocation', price: '$1,500' },
      { name: 'Meter Upgrade', price: '$3,000' },
      { name: 'Meter Riser Upgrade', price: '$1,500' },
      { name: 'Multi-Meter Installation', price: '$0.40/watt' },
      { name: 'EV Charger', price: '$1,500', note: '+ Cost of Charger' },
    ],
  },
  {
    id: 'battery',
    icon: <Battery size={14} strokeWidth={2.5} />,
    label: 'Battery & Storage Options',
    items: [
      { name: 'Tesla Powerwall 3', price: '$13,500', note: '+$1,500 if battery only' },
      { name: 'Enphase Encharge IQ 10', price: '$13,500', note: '+$1,500 if battery only' },
      { name: 'Enphase Encharge IQ 5', price: '$9,000', note: '+$1,500 if battery only' },
      { name: 'Franklin aPower 2 Battery', price: '$14,500', note: '+$1,500 if battery only' },
      { name: 'Fox ESS 8KW', price: '$9,000' },
      { name: 'Fox ESS 12KW', price: '$11,000' },
      { name: 'Fox ESS 16KW', price: '$13,000' },
      { name: 'Fox ESS 20KW', price: '$15,000' },
      { name: 'Fox ESS 24KW', price: '$17,000' },
      { name: 'Fox ESS 28KW', price: '$19,000' },
      { name: 'Generac 24KW Generator', price: '$14,500', note: 'Excludes gas line & hookup' },
    ],
  },
  {
    id: 'structural',
    icon: <Home size={14} strokeWidth={2.5} />,
    label: 'Structural & Site Adders',
    items: [
      { name: 'Ground Mount Installation', price: '$0.40/watt', note: '+ Trenching' },
      { name: 'Trenching', price: '$20/ft' },
      { name: 'Detach & Reset of Panels', price: '$400/panel' },
      { name: 'Tile / Flat Roof / Ballast System', price: '$0.25/watt' },
      { name: 'Solar Panel Critter Guard', price: '$20/ft' },
    ],
  },
  {
    id: 'admin',
    icon: <ClipboardList size={14} strokeWidth={2.5} />,
    label: 'Admin, Fees & Misc.',
    items: [
      { name: 'Project Site Surveys / Trip Charges / Truck Rolls', price: '$500' },
      { name: 'Small System Adder (4KW–6KW)', price: '$1,500', note: 'Must be within 100 mi of metro areas' },
      { name: 'Small System Adder (4KW or less)', price: '$2,500', note: 'Must be within 100 mi of metro areas' },
      { name: 'Company Generated Lead', price: '$0.40/watt' },
      { name: 'SREC Project Filing', price: '$1,500' },
      { name: 'REAP Grant Application', price: '$750', note: 'Upfront — subtracted once approved' },
      { name: 'Credit Repair', price: '$200' },
      { name: 'FEOC Content Package', price: '$0.10/watt' },
      { name: 'Domestic Content Package', price: '$0.30/watt' },
    ],
  },
  {
    id: 'home-services',
    icon: <Droplets size={14} strokeWidth={2.5} />,
    label: 'Home Services',
    items: [
      { name: 'Water Softener', price: '$3,500' },
    ],
  },
];

/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */
export const AddersPage = () => {
  const [activeSpecSheet, setActiveSpecSheet] = useState<EquipmentSpec | null>(null);

  return (
    <InternalFormPageTemplate
      title="Solar Deal Adders & Pricing Schedule"
      subtitle="Categorized pricing reference for Logic Solar sales representatives."
      eyebrow="Internal Pricing Reference"
      maxWidth="max-w-7xl"
    >
      <style dangerouslySetInnerHTML={{ __html: adderStyles }} />

      {/* ── Google Drive Datasheet CTA ── */}
      <div className="ps-datasheet-row">
        <a
          href="https://drive.google.com/drive/u/0/folders/11lN-Gn6-nSdqfK9RDShF9s6zajY4oDSm"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-white border border-slate-300 hover:border-[#f9cd0d] shadow-sm hover:shadow-md transition-all group cursor-pointer text-[#1b2a33]"
          style={{ textDecoration: 'none' }}
        >
          <div
            className="flex items-center justify-center rounded-full transition-colors duration-300 group-hover:bg-[#f9cd0d]"
            style={{ width: 28, height: 28, background: 'rgba(249,205,13,0.2)' }}
          >
            <FileText size={14} />
          </div>
          <span style={{ fontSize: 12, fontWeight: 800, whiteSpace: 'nowrap', color: '#1b2a33' }}>
            All Equipment Datasheets (Google Drive)
          </span>
          <ExternalLink size={13} style={{ color: '#8a98a0', marginLeft: 2 }} className="group-hover:text-[#1b2a33] transition-colors" />
        </a>
      </div>

      {/* ── EQUIPMENT STACK SECTION ── */}
      <div className="eq-stack-wrapper">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: '#1b2a33', color: '#f9cd0d', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontWeight: 800 }}>
            <Layers size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 800, textTransform: 'uppercase', color: '#1b2a33', margin: 0, letterSpacing: '-0.01em' }}>
              Equipment Stack
            </h3>
            <p style={{ fontSize: 11, color: '#64748b', margin: 0 }}>
              Approved module and inverter tier configurations with spec sheets
            </p>
          </div>
        </div>

        {/* Equipment stack cards */}
        <div className="eq-stack-grid">
          {EQUIPMENT_STACKS.map((stack) => (
            <div key={stack.id} className="eq-card">
              <div>
                {/* Header */}
                <div className="eq-card-header">
                  <span className="eq-card-title">{stack.name}</span>
                  <span className={stack.badgeClass}>{stack.badge}</span>
                </div>

                {/* Items */}
                {stack.items.map((spec) => (
                  <div key={spec.id} className="eq-item">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
                        {spec.type === 'Modules' ? (
                          <Sun size={12} style={{ color: '#d97706' }} />
                        ) : spec.type === 'Storage' ? (
                          <Battery size={12} style={{ color: '#16a34a' }} />
                        ) : (
                          <Cpu size={12} style={{ color: '#2563eb' }} />
                        )}
                        <span style={{ fontSize: 9, fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.05em' }}>
                          {spec.type}
                        </span>
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: '#1b2a33', fontFamily: 'monospace' }}>
                        {spec.model}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveSpecSheet(spec)}
                      className="eq-btn"
                    >
                      <FileText size={11} />
                      <span>Spec Sheet</span>
                    </button>
                  </div>
                ))}
                {stack.note && (
                  <p style={{ fontSize: 11, color: '#64748b', margin: '0 0 10px' }}>{stack.note}</p>
                )}
              </div>

              <div style={{ paddingTop: 10, borderTop: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyBetween: 'space-between', fontSize: 10, color: '#64748b' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Award size={12} style={{ color: '#eab308' }} /> Approved Tier
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Two-column pricing grid ── */}
      <div className="ps-wrapper">
        {categories.map((cat) => (
          <div key={cat.id} className="ps-card">
            {/* Header */}
            <div className="ps-header">
              <span className="ps-header-icon">{cat.icon}</span>
              {cat.label}
            </div>

            {/* Rows */}
            {cat.items.map((item, idx) => (
              <div key={idx} className="ps-row">
                <span className="ps-name">
                  {item.name}
                  {item.note && <span className="ps-note">{item.note}</span>}
                </span>
                <span className="ps-price">{item.price}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* ── SPEC SHEET MODAL ── */}
      {activeSpecSheet && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}>
          <div style={{ width: '100%', maxWidth: 540, background: '#1b2a33', border: '1px solid #254350', borderRadius: 20, padding: 24, color: '#ffffff', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', position: 'relative' }}>
            <button
              type="button"
              onClick={() => setActiveSpecSheet(null)}
              style={{ position: 'absolute', top: 16, right: 16, width: 32, height: 32, borderRadius: '50%', background: '#254350', color: '#ffffff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}
            >
              <X size={16} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: '#f9cd0d', color: '#1b2a33', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontWeight: 900 }}>
                <FileText size={22} />
              </div>
              <div>
                <span style={{ fontSize: 9, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#f9cd0d' }}>
                  Official Datasheet • {activeSpecSheet.manufacturer}
                </span>
                <h3 style={{ fontSize: 18, fontWeight: 900, textTransform: 'uppercase', color: '#ffffff', margin: 0, lineHeight: 1.2 }}>
                  {activeSpecSheet.fullTitle}
                </h3>
              </div>
            </div>

            <div style={{ background: '#254350', padding: 12, borderRadius: 10, fontSize: 12, color: '#e2e8f0', marginBottom: 20, display: 'flex', alignItems: 'center', justifyBetween: 'space-between' }}>
              <span>📄 {activeSpecSheet.specSheetName}</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
              {Object.entries(activeSpecSheet.specsSummary).map(([key, val]) => (
                <div key={key} style={{ background: '#121e24', padding: 12, borderRadius: 10, border: '1px solid #254350' }}>
                  <span style={{ display: 'block', fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 2 }}>
                    {key.replace(/([A-Z])/g, ' $1')}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#ffffff' }}>
                    {val}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <a
                href={activeSpecSheet.specSheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ flex: 1, padding: '12px 16px', background: '#f9cd0d', color: '#1b2a33', borderRadius: 10, fontWeight: 800, fontSize: 12, textTransform: 'uppercase', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyCenter: 'center', gap: 6 }}
              >
                <Download size={14} /> Open Datasheet PDF
              </a>
              <button
                type="button"
                onClick={() => setActiveSpecSheet(null)}
                style={{ padding: '12px 20px', background: '#254350', color: '#ffffff', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </InternalFormPageTemplate>
  );
};
