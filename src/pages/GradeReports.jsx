import { FileText, Info, Calendar, BookOpen, Lock, Eye, EyeOff } from 'lucide-react';
import { useState, useEffect } from 'react';

const TERM1_WEEKS = [14, 13, 12, 11, 10, 8, 7, 6, 5, 4, 3, 2, 1];
const TERM2_WEEKS = [12, 11, 10, 9, 7, 6, 5, 4, 3, 2, 1];
const TERM1_4CL_WEEKS = [13, 12, 11, 10, 9, 8, 7, 6];

const TERM1_WEEK_REPORTS = {
  1: [
    "COM431.pdf", "ENGG431.pdf", "GIS231.pdf", "HRP431.pdf", "IT331.pdf", 
    "LAW231.pdf", "LDM331.pdf", "OM231.pdf", "PHI231.pdf", "PHY331.pdf", 
    "RES331.pdf", "RES431.pdf", "RM431.pdf", "SGD231.pdf", "TI331.pdf"
  ],
  2: [
    "COM431.pdf", "ENGG431.pdf", "GIS231.pdf", "HRP431.pdf", "IT331.pdf",
    "LAW231.pdf", "LDM331.pdf", "MAT231.pdf", "OM231.pdf", "PHI231.pdf",
    "PHY331.pdf", "RES331.pdf", "RES431.pdf", "RM431.pdf", "SGD231.pdf",
    "TI331.pdf", "WIT431.pdf"
  ],
  3: [
    "COM431.pdf", "ENGG431.pdf", "GIS231.pdf", "HRP431.pdf", "IT331.pdf",
    "LAW231.pdf", "LDM331.pdf", "MAT231.pdf", "OM231.pdf", "PHI231.pdf",
    "PHY331(.pdf", "RES331.pdf", "RES431.pdf", "RM431.pdf", "SGD231.pdf",
    "TI331.pdf", "WIT431.pdf"
  ],
  4: [
    "1CL/COM431.pdf", "1CL/ENGG431.pdf", "1CL/HRP431.pdf", "1CL/RES431.pdf", "1CL/RM431.pdf", "1CL/WIT431.pdf",
    "2CL/IT331.pdf", "2CL/LDM331.pdf", "2CL/PHY331.pdf", "2CL/RES331.pdf", "2CL/TI331.pdf",
    "3CL/GIS231.pdf", "3CL/LAW231.pdf", "3CL/MAT231.pdf", "3CL/OM231.pdf", "3CL/PHI231.pdf", "3CL/SGD231.pdf"
  ],
  5: [
    "1CL/COM431.pdf", "1CL/ENGG431.pdf", "1CL/HRP431.pdf", "1CL/RES431.pdf", "1CL/RM431.pdf", "1CL/WIT431.pdf",
    "2CL/IT331.pdf", "2CL/LDM331.pdf", "2CL/PHY331.pdf", "2CL/RES331.pdf", "2CL/TI331.pdf",
    "3CL/GIS231.pdf", "3CL/LAW231.pdf", "3CL/MAT231.pdf", "3CL/OM231.pdf", "3CL/PHI231.pdf", "3CL/SGD231.pdf"
  ],
  6: [
    "1CL/COM431.pdf", "1CL/ENGG431.pdf", "1CL/HRP431.pdf", "1CL/RES431.pdf", "1CL/RM431.pdf", "1CL/WIT431.pdf",
    "2CL/IT331.pdf", "2CL/LDM331.pdf", "2CL/PHY331.pdf", "2CL/RES331.pdf", "2CL/TI331.pdf",
    "3CL/GIS231.pdf", "3CL/LAW231.pdf", "3CL/MAT231.pdf", "3CL/OM231.pdf", "3CL/PHI231.pdf", "3CL/SGD231.pdf"
  ],
  7: [
    "1CL/COM431.pdf", "1CL/ENGG431.pdf", "1CL/HRP431.pdf", "1CL/RES431.pdf", "1CL/RM431.pdf", "1CL/WIT431.png",
    "2CL/IT331.pdf", "2CL/LDM331.pdf", "2CL/PHY331.pdf", "2CL/RES331.pdf", "2CL/TI331.pdf",
    "3CL/GIS231.pdf", "3CL/LAW231.pdf", "3CL/MAT231.pdf", "3CL/OM231.pdf", "3CL/PHI231.pdf", "3CL/SGD231.pdf"
  ],
  8: [
    "COM431.pdf", "ENGG431.pdf", "GIS231.pdf", "HRP431.pdf", "IT331.pdf",
    "LAW231.pdf", "LDM331.pdf", "MAT231.pdf", "OM231.pdf", "PHI231.pdf",
    "PHY331.pdf", "RES331.pdf", "RES431.pdf", "RM431.pdf", "SGD231.pdf",
    "TI331.pdf", "WIT431.pdf"
  ],
  10: [
    "1CL/COM431.pdf", "1CL/ENGG431.pdf", "1CL/HRP431.pdf", "1CL/RES431.pdf", "1CL/RM431.pdf", "1CL/WIT431.pdf",
    "2CL/IT331.pdf", "2CL/LDM331.pdf", "2CL/PHY331.pdf", "2CL/RES331.pdf", "2CL/TI331.pdf",
    "3CL/GIS231.pdf", "3CL/LAW231.pdf", "3CL/MAT231.pdf", "3CL/OM231.pdf", "3CL/PHI231.pdf", "3CL/SGD231.pdf"
  ],
  11: [
    "1CL/COM431.pdf", "1CL/ENGG431.pdf", "1CL/HRP431.pdf", "1CL/RES431.pdf", "1CL/RM431.pdf", "1CL/WIT431.pdf",
    "2CL/IT331.pdf", "2CL/LDM331.pdf", "2CL/PHY331.pdf", "2CL/RES331.pdf", "2CL/TI331.pdf",
    "3CL/GIS231.pdf", "3CL/LAW231.pdf", "3CL/MAT231.pdf", "3CL/OM231.pdf", "3CL/PHI231.pdf", "3CL/SGD231.pdf"
  ],
  12: [
    "1CL/COM431.pdf", "1CL/ENGG431.pdf", "1CL/HRP431.pdf", "1CL/RES431.pdf", "1CL/RM431.pdf", "1CL/WIT431.pdf",
    "2CL/IT331.pdf", "2CL/LDM331.pdf", "2CL/PHY331.pdf", "2CL/RES331.pdf", "2CL/TI331.pdf",
    "3CL/GIS231.pdf", "3CL/LAW231.pdf", "3CL/MAT231.pdf", "3CL/OM231.pdf", "3CL/PHI231.pdf", "3CL/SGD231.pdf"
  ],
  13: [
    "1CL/COM431.pdf", "1CL/ENGG431.pdf", "1CL/HRP431.pdf", "1CL/RES431.pdf", "1CL/RM431.pdf", "1CL/WIT431.pdf",
    "2CL/IT331.pdf", "2CL/LDM331.pdf", "2CL/PHY331.pdf", "2CL/RES331.pdf", "2CL/TI331.pdf",
    "3CL/GIS231.pdf", "3CL/LAW231.pdf", "3CL/MAT231.pdf", "3CL/OM231.pdf", "3CL/PHI231.pdf", "3CL/SGD231.pdf"
  ],
  14: [
    "1CL/COM431.pdf", "1CL/ENGG431.pdf", "1CL/HRP431.pdf", "1CL/RES431.pdf", "1CL/RM431.pdf", "1CL/WIT431.pdf",
    "2CL/IT331.pdf", "2CL/LDM331.pdf", "2CL/PHY331.pdf", "2CL/RES331.pdf", "2CL/TI331.pdf",
    "3CL/GIS231.pdf", "3CL/LAW231.pdf", "3CL/MAT231.pdf", "3CL/MATH231.pdf", "3CL/OM231.pdf", "3CL/PHI231.pdf", "3CL/SGD231.pdf"
  ]
};

const TERM2_WEEK_REPORTS = {
  1: [
    "1CL/CD432.pdf", "1CL/ED432.pdf", "1CL/HMA432.pdf", "1CL/LAW432.pdf", "1CL/RES432.pdf", "1CL/STSS432.pdf",
    "2CL/COM332.pdf", "2CL/IR332.pdf", "2CL/LCO332.pdf", "2CL/STAT332.pdf", "2CL/WIT332.pdf",
    "3CL/IT232.pdf", "3CL/MAT232.pdf", "3CL/PHY232.pdf", "3CL/PSY232.pdf", "3CL/RM232.pdf"
  ],
  2: [
    "1CL/CD432.pdf", "1CL/ED432.pdf", "1CL/HMA432.pdf", "1CL/LAW432.pdf", "1CL/RES432.pdf", "1CL/STSS432.pdf",
    "2CL/COM332.pdf", "2CL/IR332.pdf", "2CL/LCO332.pdf", "2CL/STAT332.pdf", "2CL/WIT332.pdf",
    "3CL/IT232.pdf", "3CL/MAT232.pdf", "3CL/PHY232.pdf", "3CL/PSY232.pdf", "3CL/RM232.pdf"
  ],
  3: [
    "1CL/CD432.pdf", "1CL/ED432.pdf", "1CL/HMA432.pdf", "1CL/LAW432.pdf", "1CL/RES432.pdf", "1CL/STSS432.pdf",
    "2CL/COM332.pdf", "2CL/IR332.pdf", "2CL/LCO332.pdf", "2CL/STAT332.pdf", "2CL/WIT332.pdf",
    "3CL/IT232.pdf", "3CL/MAT232.pdf", "3CL/PHY232.pdf", "3CL/RM232.pdf"
  ],
  4: [
    "1CL/CD432.pdf", "1CL/ED432.pdf", "1CL/HMA432.pdf", "1CL/LAW432.pdf", "1CL/RES432.pdf", "1CL/STSS432.pdf",
    "2CL/COM332.pdf", "2CL/IR332.pdf", "2CL/LCO332.pdf", "2CL/STAT332.pdf", "2CL/WIT332.pdf",
    "3CL/IT232.pdf", "3CL/PHY232.pdf", "3CL/PSY232.pdf", "3CL/RM232.pdf"
  ],
  5: [
    "1CL/CD432.pdf", "1CL/ED432.pdf", "1CL/HMA432.pdf", "1CL/LAW432.pdf", "1CL/RES432.pdf", "1CL/STSS432.pdf",
    "2CL/COM332.pdf", "2CL/IR332.pdf", "2CL/LCO332.pdf", "2CL/STAT332.pdf", "2CL/WIT332.pdf",
    "3CL/IT232.pdf", "3CL/PHY232.pdf", "3CL/PSY232.pdf", "3CL/RM232.pdf"
  ],
  6: [
    "1CL/CD432.pdf", "1CL/ED432.pdf", "1CL/HMA432.pdf", "1CL/LAW432.pdf", "1CL/RES432.pdf", "1CL/STSS432.pdf",
    "2CL/COM332.pdf", "2CL/IR332.pdf", "2CL/LCO332.pdf", "2CL/STAT332.pdf", "2CL/WIT332.pdf",
    "3CL/IT232.pdf", "3CL/PHY232.pdf", "3CL/PSY232.pdf", "3CL/RM232.pdf"
  ],
  7: [
    "1CL/CD432.pdf", "1CL/ED432.pdf", "1CL/HMA432.pdf", "1CL/LAW432.pdf", "1CL/RES432.pdf", "1CL/STSS432.pdf",
    "2CL/COM332.pdf", "2CL/IR332.pdf", "2CL/LCO332.pdf", "2CL/STAT332.pdf", "2CL/WIT332.pdf",
    "3CL/IT232.pdf", "3CL/MAT232.pdf", "3CL/PHY232.pdf", "3CL/PSY232.pdf", "3CL/RM232.pdf"
  ],
  9: [
    "1CL/CD432.pdf", "1CL/ED432.pdf", "1CL/HMA432.pdf", "1CL/LAW432.pdf", "1CL/RES432.pdf", "1CL/STSS432.pdf",
    "2CL/COM332.pdf", "2CL/IR332.pdf", "2CL/LCO332.pdf", "2CL/STAT332.pdf", "2CL/WIT332.pdf",
    "3CL/IT232.pdf", "3CL/MAT232.pdf", "3CL/PHY232.pdf", "3CL/PSY232.pdf", "3CL/RM232.pdf"
  ],
  10: [
    "1CL/CD432.pdf", "1CL/ED432.pdf", "1CL/HMA432.pdf", "1CL/LAW432.pdf", "1CL/RES432.pdf", "1CL/STSS432.pdf",
    "2CL/COM332.pdf", "2CL/IR332.pdf", "2CL/LCO332.pdf", "2CL/STAT332.pdf", "2CL/WIT332.pdf",
    "3CL/IT232.pdf", "3CL/MAT232.pdf", "3CL/PHY232.pdf", "3CL/PSY232.pdf", "3CL/RM232.pdf"
  ],
  11: [
    "1CL/CD432.pdf", "1CL/ED432.pdf", "1CL/HMA432.pdf", "1CL/LAW432.pdf", "1CL/RES432.pdf", "1CL/STSS432.pdf",
    "2CL/COM332.pdf", "2CL/IR332.pdf", "2CL/LCO332.pdf", "2CL/STAT332.pdf", "2CL/WIT332.pdf",
    "3CL/IT232.pdf", "3CL/MAT232.pdf", "3CL/PHY232.pdf", "3CL/PSY232.pdf", "3CL/RM232.pdf"
  ],
  12: [
    "3CL/PHY232.pdf"
  ]
};
const TERM1_4CL_WEEK_REPORTS = {
  6: [
    "ECO132.pdf", "MAT132.pdf", "PHI132.pdf", "POM132.pdf", "STES132.pdf"
  ],
  7: [
    "ECO132.pdf", "MAT132.pdf", "PHI132.pdf", "POM132.pdf", "STES132.pdf"
  ],
  8: [
    "ECO132.pdf", "MAT132.pdf", "PHI132.pdf", "POM132.pdf", "STES132.pdf"
  ],
  9: [
    "ECO132.pdf", "MAT132.pdf", "PHI132.pdf", "POM132.pdf", "STES132.pdf"
  ],
  10: [
    "ECO132.pdf", "MAT132.pdf", "PHI132.pdf", "POM132.pdf", "STES132.pdf"
  ],
  11: [
    "ECO132.pdf", "MAT132.pdf", "PHI132.pdf", "POM132.pdf", "STES132.pdf"
  ],
  12: [
    "ECO132.pdf", "MAT132.pdf", "PHI132.pdf", "POM132.pdf", "STES132.pdf"
  ],
  13: [
    "ECO132.pdf", "MAT132.pdf", "PHI132.pdf", "POM132.pdf", "STES132.pdf"
  ]
};

export default function GradeReports() {
  const [selectedTerm, setSelectedTerm] = useState(1);
  const WEEKS = selectedTerm === 1 ? TERM1_WEEKS : (selectedTerm === 3 ? TERM1_4CL_WEEKS : TERM2_WEEKS);
  const WEEK_REPORTS = selectedTerm === 1 ? TERM1_WEEK_REPORTS : (selectedTerm === 3 ? TERM1_4CL_WEEK_REPORTS : TERM2_WEEK_REPORTS);
  
  const [activeWeek, setActiveWeek] = useState(WEEKS.length > 0 ? WEEKS[0] : 14);
  const [selectedReport, setSelectedReport] = useState(WEEK_REPORTS[activeWeek]?.[0] || null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const defaultWeek = WEEKS.length > 0 ? WEEKS[0] : 14;
    setActiveWeek(defaultWeek);
    if (WEEK_REPORTS[defaultWeek] && WEEK_REPORTS[defaultWeek].length > 0) {
      setSelectedReport(WEEK_REPORTS[defaultWeek][0]);
    } else {
      setSelectedReport(null);
    }
  }, [selectedTerm]);


  const handleWeekChange = (week) => {
    setActiveWeek(week);
    if (WEEK_REPORTS[week] && WEEK_REPORTS[week].length > 0) {
      setSelectedReport(WEEK_REPORTS[week][0]);
    } else {
      setSelectedReport(null);
    }
    setLoading(true);
  };

  const handleReportChange = (e) => {
    setSelectedReport(e.target.value);
    setLoading(true);
  };

  const getPdfUrl = () => {
    if (!selectedReport) return '';
    if (selectedTerm === 3) {
      return `/4CL_week${activeWeek}/${selectedReport}#toolbar=0&navpanes=0&scrollbar=0`;
    }
    if (selectedTerm === 2) {
      return encodeURI(`/2nd TERM/Deficiency Week ${activeWeek}/${selectedReport}`) + '#toolbar=0&navpanes=0&scrollbar=0';
    }
    return `/week${activeWeek}(def)/${selectedReport}#toolbar=0&navpanes=0&scrollbar=0`;
  };

  if (!isAuthenticated) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div className="glass-card modal-inner" style={{ padding: '3rem', maxWidth: '420px', width: '100%', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'color-mix(in srgb, var(--accent-primary) 15%, transparent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            <Lock size={28} style={{ color: 'var(--accent-primary)' }} />
          </div>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Clearance Required</span>
          <h2 className="font-serif" style={{ marginBottom: '0.5rem' }}>Restricted Access</h2>
          <p className="text-muted" style={{ marginBottom: '2rem', fontSize: '0.9rem' }}>This section contains sensitive grade reports. Please enter the access code to continue.</p>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (password === 'melchorhall') {
              setIsAuthenticated(true);
              setAuthError('');
            } else {
              setAuthError('Incorrect password. Access denied.');
            }
          }}>
            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setAuthError(''); }}
                placeholder="Enter access code..."
                className="input-field"
                style={{ width: '100%', paddingRight: '3rem' }}
                autoFocus
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '0.25rem' }}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {authError && (
              <p style={{ color: 'var(--accent-crimson)', fontSize: '0.85rem', marginBottom: '1rem' }}>{authError}</p>
            )}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Unlock</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="grade-reports-page">
      <header className="page-header">
        <span className="eyebrow">Restricted Archive</span>
        <div className="flex-between" style={{ alignItems: 'flex-end', gap: '1.5rem' }}>
          <div>
            <h1 className="font-serif" style={{ margin: 0 }}>Deficiency Reports</h1>
            <p className="text-muted" style={{ marginTop: '0.6rem' }}>Weekly Deficiency Reports (1CL &ndash; 4CL)</p>
          </div>
          <span className="label-tactical hide-mobile" style={{ flexShrink: 0 }}>Week {activeWeek} // Declassified</span>
        </div>
      </header>

      {/* Term & Week Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '0.25rem', background: 'var(--surface-overlay)', padding: '0.25rem', borderRadius: '8px', border: '1px solid var(--surface-border)' }}>
          <button
            onClick={() => setSelectedTerm(1)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              border: 'none',
              background: selectedTerm === 1 ? 'var(--accent-primary)' : 'transparent',
              color: selectedTerm === 1 ? 'var(--on-accent)' : 'var(--text-secondary)',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            1st Term
          </button>
          <button
            onClick={() => setSelectedTerm(3)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              border: 'none',
              background: selectedTerm === 3 ? 'var(--accent-primary)' : 'transparent',
              color: selectedTerm === 3 ? 'var(--on-accent)' : 'var(--text-secondary)',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            1st Term (4CL)
          </button>
          <button
            onClick={() => setSelectedTerm(2)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              border: 'none',
              background: selectedTerm === 2 ? 'var(--accent-primary)' : 'transparent',
              color: selectedTerm === 2 ? 'var(--on-accent)' : 'var(--text-secondary)',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            2nd Term
          </button>
        </div>

        <div className="glass-panel" style={{ padding: '0.25rem', display: 'flex', gap: '0.5rem', overflowX: 'auto', flex: 1, alignItems: 'center' }}>
          {WEEKS.length === 0 ? (
            <div style={{ padding: '0.25rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>No reports available for this term.</div>
          ) : (
            WEEKS.map(week => (
          <button
            key={week}
            onClick={() => handleWeekChange(week)}
            style={{
              padding: '0.6rem 1.15rem',
              borderRadius: 'var(--radius-sm)',
              border: activeWeek === week ? '1px solid transparent' : '1px solid var(--surface-border)',
              background: activeWeek === week
                ? 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-primary-deep) 100%)'
                : 'transparent',
              color: activeWeek === week ? 'var(--on-accent)' : 'var(--text-secondary)',
              boxShadow: activeWeek === week ? '0 4px 14px -4px var(--accent-primary)' : 'none',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              letterSpacing: '0.04em',
              fontWeight: activeWeek === week ? 700 : 500,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              whiteSpace: 'nowrap'
            }}
          >
            <Calendar size={18} />
            Week {week}
          </button>
          ))
        )}
        </div>
      </div>

      {!WEEK_REPORTS[activeWeek] ? (
        <div className="glass-panel" style={{ marginBottom: '2.5rem', padding: '2rem', textAlign: 'center' }}>
          <Info size={40} style={{ color: 'var(--text-muted)', marginBottom: '1rem', display: 'inline-block' }} />
          <h3>No Reports Available</h3>
          <p className="text-muted">Deficiency reports for Week {activeWeek} have not been uploaded yet.</p>
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: '0', overflow: 'hidden', height: '75vh', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--surface-border)', background: 'var(--surface-overlay)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <FileText size={20} style={{ color: 'var(--accent-primary)' }} />
              <h2 style={{ fontSize: '1.1rem', margin: 0, fontWeight: 600 }}>Document Viewer</h2>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <BookOpen size={18} style={{ color: 'var(--text-muted)' }} />
              <select 
                value={selectedReport || ''} 
                onChange={handleReportChange}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  background: 'var(--surface-background)',
                  border: '1px solid var(--surface-border)',
                  color: 'var(--text-primary)',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {(() => {
                  const reports = WEEK_REPORTS[activeWeek];
                  const groups = { '1CL': [], '2CL': [], '3CL': [], '4CL': [], 'Other': [] };
                  reports.forEach(report => {
                    const basename = report.split('/').pop();
                    const match = basename.match(/\d/);
                    if (match) {
                      if (match[0] === '4') groups['1CL'].push(report);
                      else if (match[0] === '3') groups['2CL'].push(report);
                      else if (match[0] === '2') groups['3CL'].push(report);
                      else if (match[0] === '1') groups['4CL'].push(report);
                      else groups['Other'].push(report);
                    } else {
                      groups['Other'].push(report);
                    }
                  });

                  return Object.keys(groups).map(groupLabel => {
                    if (groups[groupLabel].length === 0) return null;
                    return (
                      <optgroup key={groupLabel} label={`${groupLabel} Courses`}>
                        {groups[groupLabel].map(report => (
                          <option key={report} value={report}>
                            {report.split('/').pop().replace(/\.(pdf|png|jpe?g)$/i, '')}
                          </option>
                        ))}
                      </optgroup>
                    );
                  });
                })()}
              </select>
            </div>
          </div>
          
          <div style={{ flex: 1, position: 'relative', background: 'var(--surface-background)' }}>
            {loading && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 0 }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  border: '3px solid var(--surface-border)', 
                  borderTopColor: 'var(--accent-primary)', 
                  borderRadius: '50%', 
                  animation: 'spin 1s linear infinite',
                  marginBottom: '1rem'
                }}></div>
                <p style={{ color: 'var(--text-secondary)' }}>Loading Document...</p>
                <style>{`
                  @keyframes spin {
                    to { transform: rotate(360deg); }
                  }
                `}</style>
              </div>
            )}
            
            {selectedReport && (
              selectedReport.match(/\.(png|jpe?g)$/i) ? (
                <div style={{ width: '100%', height: '100%', overflow: 'auto', display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1, background: 'var(--surface-background)', padding: '1rem' }}>
                  <img 
                    key={selectedReport}
                    src={getPdfUrl().split('#')[0]} 
                    alt="Deficiency Report Image" 
                    style={{ maxWidth: '100%', objectFit: 'contain', border: '1px solid var(--surface-border)', borderRadius: '4px' }}
                    onLoad={() => setLoading(false)}
                  />
                </div>
              ) : (
                <iframe 
                  key={selectedReport}
                  src={getPdfUrl()}
                  title="Deficiency Report PDF Viewer"
                  width="100%"
                  height="100%"
                  style={{ border: 'none', position: 'relative', zIndex: 1, background: 'transparent' }}
                  onLoad={() => setLoading(false)}
                />
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
