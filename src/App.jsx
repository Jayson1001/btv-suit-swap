import { useState, useEffect } from "react";

const FONTS_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Source+Sans+3:wght@300;400;500;600&display=swap');
  
  :root {
    --navy: #1a2332;
    --navy-light: #2a3a4e;
    --cream: #f5f0e8;
    --cream-dark: #e8e0d2;
    --burgundy: #8b2635;
    --burgundy-light: #a63346;
    --forest: #2d5016;
    --gold: #c4a35a;
    --gold-light: #d4b872;
    --charcoal: #3a3a3a;
    --warm-gray: #6b6560;
    --light-gray: #d4cfc7;
  }
  
  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  body {
    font-family: 'Source Sans 3', sans-serif;
    background: var(--cream);
    color: var(--navy);
  }
  
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-10px); }
    to { opacity: 1; transform: translateX(0); }
  }
  
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
`;

const MOCK_LISTINGS = [
  {
    id: 1,
    title: "Brooks Brothers Fitzgerald Fit",
    brand: "Brooks Brothers",
    size: "42R",
    chest: '44"', shoulders: '18.5"', sleeve: '25"', inseam: '32"',
    color: "Charcoal Gray",
    condition: "Excellent",
    type: "swap",
    price: null,
    description: "Worn twice to weddings. Two-button, notch lapel, fully canvassed. Looking to swap for something in navy or lighter gray.",
    seller: "Mike T.",
    neighborhood: "Old North End",
    posted: "2 days ago",
    image: "🏷️"
  },
  {
    id: 2,
    title: "SuitSupply Napoli",
    brand: "SuitSupply",
    size: "40R",
    chest: '42"', shoulders: '17.5"', sleeve: '24.5"', inseam: '31"',
    color: "Navy Blue",
    condition: "Like New",
    type: "sale",
    price: 185,
    description: "Half-canvassed, super 110s wool. Slim fit. Bought for a job that went remote — barely worn. Includes original garment bag.",
    seller: "James K.",
    neighborhood: "South End",
    posted: "5 days ago",
    image: "👔"
  },
  {
    id: 3,
    title: "J.Crew Ludlow Two-Piece",
    brand: "J.Crew",
    size: "44L",
    chest: '46"', shoulders: '19"', sleeve: '26"', inseam: '33"',
    color: "Medium Gray",
    condition: "Good",
    type: "either",
    price: 95,
    description: "Classic Ludlow fit, Italian wool. Minor wear on inner lining but exterior is great. Open to swap for 44L in earth tones or sell.",
    seller: "Dan R.",
    neighborhood: "Hill Section",
    posted: "1 week ago",
    image: "🎩"
  },
  {
    id: 4,
    title: "Hugo Boss Slim Fit Tuxedo",
    brand: "Hugo Boss",
    size: "38R",
    chest: '40"', shoulders: '17"', sleeve: '24"', inseam: '30"',
    color: "Black",
    condition: "Excellent",
    type: "sale",
    price: 275,
    description: "Peak lapel, satin trim. Worn to one gala. Includes matching vest. Perfect for someone who has events coming up.",
    seller: "Chris M.",
    neighborhood: "Downtown",
    posted: "3 days ago",
    image: "🤵"
  },
  {
    id: 5,
    title: "Banana Republic Heritage Fit",
    brand: "Banana Republic",
    size: "40R",
    chest: '42"', shoulders: '18"', sleeve: '24.5"', inseam: '31"',
    color: "Olive Green",
    condition: "Good",
    type: "swap",
    price: null,
    description: "Unique color — gets tons of compliments. Just doesn't fit my shoulders anymore. Looking for anything in 42R.",
    seller: "Alex P.",
    neighborhood: "New North End",
    posted: "4 days ago",
    image: "🧥"
  },
  {
    id: 6,
    title: "Charles Tyrwhitt Three-Piece",
    brand: "Charles Tyrwhitt",
    size: "46R",
    chest: '48"', shoulders: '19.5"', sleeve: '25.5"', inseam: '32"',
    color: "Windowpane Blue",
    condition: "Like New",
    type: "either",
    price: 150,
    description: "Full three-piece with matching vest. Slim fit despite the size. Great for bigger guys who still want a modern silhouette.",
    seller: "Tom B.",
    neighborhood: "Five Sisters",
    posted: "6 days ago",
    image: "👗"
  }
];

const MOCK_EVENTS = [
  {
    id: 1,
    title: "Spring Suit Swap at Foam Brewers",
    date: "April 12, 2026",
    time: "1:00 PM – 5:00 PM",
    location: "Foam Brewers, 112 Lake St",
    description: "Bring up to 5 suits on hangers. Fitting rooms available. $5 entry includes a beer. All unclaimed suits donated to Career Closet VT.",
    spots: 42,
    spotsTotal: 60
  },
  {
    id: 2,
    title: "Professional Wear Pop-Up",
    date: "May 3, 2026",
    time: "10:00 AM – 2:00 PM",
    location: "Burlington City Arts, 135 Church St",
    description: "Suits, blazers, dress shoes, and accessories. Swap or buy. Free entry. Tailoring consultations available from local tailor Paul's Alterations.",
    spots: 28,
    spotsTotal: 50
  },
  {
    id: 3,
    title: "Summer Wedding Prep Swap",
    date: "June 7, 2026",
    time: "12:00 PM – 4:00 PM",
    location: "Waterfront Park Pavilion",
    description: "Wedding season is coming! Find your look without the markup. Tuxedos, suits, and accessories. Bring items to trade or cash to buy.",
    spots: 55,
    spotsTotal: 75
  }
];

const TypeBadge = ({ type }) => {
  const config = {
    swap: { label: "SWAP", bg: "var(--forest)", color: "#fff" },
    sale: { label: "FOR SALE", bg: "var(--burgundy)", color: "#fff" },
    either: { label: "SWAP / SALE", bg: "var(--gold)", color: "var(--navy)" }
  };
  const c = config[type];
  return (
    <span style={{
      display: "inline-block",
      padding: "3px 10px",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "1.5px",
      background: c.bg,
      color: c.color,
      borderRadius: "2px",
      textTransform: "uppercase",
      fontFamily: "'Source Sans 3', sans-serif"
    }}>
      {c.label}
    </span>
  );
};

const ListingCard = ({ listing, onClick }) => (
  <div
    onClick={() => onClick(listing)}
    style={{
      background: "#fff",
      border: "1px solid var(--light-gray)",
      borderRadius: "3px",
      padding: "24px",
      cursor: "pointer",
      transition: "all 0.25s ease",
      animation: "fadeUp 0.5s ease both",
      position: "relative",
      overflow: "hidden"
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-3px)";
      e.currentTarget.style.boxShadow = "0 8px 30px rgba(26,35,50,0.12)";
      e.currentTarget.style.borderColor = "var(--gold)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
      e.currentTarget.style.borderColor = "var(--light-gray)";
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
      <TypeBadge type={listing.type} />
      <span style={{ fontSize: "12px", color: "var(--warm-gray)", fontWeight: 300 }}>{listing.posted}</span>
    </div>
    
    <div style={{
      fontSize: "48px",
      margin: "10px 0 16px",
      opacity: 0.8
    }}>
      {listing.image}
    </div>
    
    <h3 style={{
      fontFamily: "'Playfair Display', serif",
      fontSize: "18px",
      fontWeight: 600,
      marginBottom: "4px",
      lineHeight: 1.3,
      color: "var(--navy)"
    }}>
      {listing.title}
    </h3>
    
    <p style={{ fontSize: "13px", color: "var(--warm-gray)", marginBottom: "12px", fontWeight: 300 }}>
      Size {listing.size} · {listing.color} · {listing.condition}
    </p>
    
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: "12px",
      borderTop: "1px solid var(--cream-dark)"
    }}>
      <span style={{ fontSize: "13px", color: "var(--navy)", fontWeight: 500 }}>
        {listing.seller} · {listing.neighborhood}
      </span>
      {listing.price && (
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "20px",
          fontWeight: 700,
          color: "var(--burgundy)"
        }}>
          ${listing.price}
        </span>
      )}
    </div>
  </div>
);

const ListingModal = ({ listing, onClose }) => {
  if (!listing) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        background: "rgba(26,35,50,0.7)",
        backdropFilter: "blur(4px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000,
        padding: "20px",
        animation: "fadeIn 0.2s ease"
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: "4px",
          maxWidth: "560px",
          width: "100%",
          maxHeight: "85vh",
          overflowY: "auto",
          padding: "36px",
          animation: "scaleIn 0.25s ease",
          position: "relative"
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: "16px", right: "16px",
            background: "none", border: "none", fontSize: "24px",
            cursor: "pointer", color: "var(--warm-gray)", lineHeight: 1
          }}
        >
          ×
        </button>
        
        <TypeBadge type={listing.type} />
        
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "28px",
          fontWeight: 700,
          margin: "16px 0 4px",
          color: "var(--navy)"
        }}>
          {listing.title}
        </h2>
        
        <p style={{ fontSize: "14px", color: "var(--warm-gray)", marginBottom: "20px" }}>
          {listing.brand} · {listing.color} · {listing.condition} condition
        </p>
        
        {listing.price && (
          <p style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "32px",
            fontWeight: 700,
            color: "var(--burgundy)",
            marginBottom: "20px"
          }}>
            ${listing.price}
          </p>
        )}
        
        <div style={{
          background: "var(--cream)",
          borderRadius: "3px",
          padding: "16px 20px",
          marginBottom: "20px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px"
        }}>
          <div>
            <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1px", color: "var(--warm-gray)", textTransform: "uppercase" }}>Size</span>
            <p style={{ fontSize: "15px", fontWeight: 500, marginTop: "2px" }}>{listing.size}</p>
          </div>
          <div>
            <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1px", color: "var(--warm-gray)", textTransform: "uppercase" }}>Chest</span>
            <p style={{ fontSize: "15px", fontWeight: 500, marginTop: "2px" }}>{listing.chest}</p>
          </div>
          <div>
            <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1px", color: "var(--warm-gray)", textTransform: "uppercase" }}>Shoulders</span>
            <p style={{ fontSize: "15px", fontWeight: 500, marginTop: "2px" }}>{listing.shoulders}</p>
          </div>
          <div>
            <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1px", color: "var(--warm-gray)", textTransform: "uppercase" }}>Sleeve</span>
            <p style={{ fontSize: "15px", fontWeight: 500, marginTop: "2px" }}>{listing.sleeve}</p>
          </div>
          <div>
            <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1px", color: "var(--warm-gray)", textTransform: "uppercase" }}>Inseam</span>
            <p style={{ fontSize: "15px", fontWeight: 500, marginTop: "2px" }}>{listing.inseam}</p>
          </div>
        </div>
        
        <p style={{ fontSize: "15px", lineHeight: 1.7, color: "var(--charcoal)", marginBottom: "24px", fontWeight: 300 }}>
          {listing.description}
        </p>
        
        <div style={{
          padding: "16px 0",
          borderTop: "1px solid var(--cream-dark)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px"
        }}>
          <div>
            <p style={{ fontSize: "15px", fontWeight: 600, color: "var(--navy)" }}>{listing.seller}</p>
            <p style={{ fontSize: "13px", color: "var(--warm-gray)" }}>{listing.neighborhood}, Burlington</p>
          </div>
          <span style={{ fontSize: "12px", color: "var(--warm-gray)" }}>Posted {listing.posted}</span>
        </div>
        
        <button style={{
          width: "100%",
          padding: "14px",
          background: "var(--navy)",
          color: "#fff",
          border: "none",
          borderRadius: "3px",
          fontSize: "13px",
          fontWeight: 600,
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          cursor: "pointer",
          fontFamily: "'Source Sans 3', sans-serif",
          transition: "background 0.2s"
        }}
          onMouseEnter={e => e.currentTarget.style.background = "var(--burgundy)"}
          onMouseLeave={e => e.currentTarget.style.background = "var(--navy)"}
        >
          {listing.type === "swap" ? "Propose a Swap" : listing.type === "sale" ? "Message Seller" : "Message About Swap or Purchase"}
        </button>
      </div>
    </div>
  );
};

const EventCard = ({ event }) => {
  const spotsLeft = event.spotsTotal - event.spots;
  const pctFull = (event.spots / event.spotsTotal) * 100;
  
  return (
    <div style={{
      background: "var(--navy)",
      color: "#fff",
      borderRadius: "3px",
      padding: "28px",
      animation: "fadeUp 0.5s ease both",
      transition: "transform 0.25s ease",
      position: "relative",
      overflow: "hidden"
    }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      <div style={{
        position: "absolute",
        top: 0, right: 0,
        width: "120px", height: "120px",
        background: "var(--gold)",
        opacity: 0.06,
        borderRadius: "0 0 0 120px"
      }} />
      
      <span style={{
        fontSize: "10px",
        fontWeight: 600,
        letterSpacing: "2px",
        color: "var(--gold)",
        textTransform: "uppercase",
        display: "block",
        marginBottom: "10px"
      }}>
        UPCOMING EVENT
      </span>
      
      <h3 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "22px",
        fontWeight: 600,
        marginBottom: "6px",
        lineHeight: 1.3
      }}>
        {event.title}
      </h3>
      
      <p style={{ fontSize: "14px", color: "var(--gold-light)", marginBottom: "14px", fontWeight: 400 }}>
        {event.date} · {event.time}
      </p>
      
      <p style={{ fontSize: "13px", opacity: 0.7, marginBottom: "4px" }}>
        📍 {event.location}
      </p>
      
      <p style={{ fontSize: "14px", lineHeight: 1.6, opacity: 0.8, margin: "14px 0", fontWeight: 300 }}>
        {event.description}
      </p>
      
      <div style={{ marginTop: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
          <span style={{ opacity: 0.6 }}>{event.spots} signed up</span>
          <span style={{ color: "var(--gold-light)" }}>{spotsLeft} spots left</span>
        </div>
        <div style={{
          height: "3px",
          background: "rgba(255,255,255,0.15)",
          borderRadius: "3px",
          overflow: "hidden"
        }}>
          <div style={{
            height: "100%",
            width: `${pctFull}%`,
            background: "var(--gold)",
            borderRadius: "3px",
            transition: "width 0.5s ease"
          }} />
        </div>
      </div>
      
      <button style={{
        marginTop: "18px",
        padding: "10px 24px",
        background: "transparent",
        color: "var(--gold)",
        border: "1px solid var(--gold)",
        borderRadius: "2px",
        fontSize: "11px",
        fontWeight: 600,
        letterSpacing: "1.5px",
        textTransform: "uppercase",
        cursor: "pointer",
        fontFamily: "'Source Sans 3', sans-serif",
        transition: "all 0.2s"
      }}
        onMouseEnter={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.color = "var(--navy)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--gold)"; }}
      >
        RSVP
      </button>
    </div>
  );
};

const PostListingForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    title: "", brand: "", size: "", color: "", condition: "Excellent",
    type: "swap", price: "", description: "", neighborhood: ""
  });
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        background: "rgba(26,35,50,0.7)", backdropFilter: "blur(4px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000, padding: "20px"
      }}>
        <div style={{
          background: "#fff", borderRadius: "4px", padding: "48px",
          textAlign: "center", maxWidth: "420px", width: "100%",
          animation: "scaleIn 0.3s ease"
        }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>✓</div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", marginBottom: "8px" }}>
            Listing Posted!
          </h3>
          <p style={{ color: "var(--warm-gray)", fontSize: "14px", lineHeight: 1.6, marginBottom: "24px" }}>
            Your suit is now visible to the BTV Suit Swap community. You'll get a notification when someone's interested.
          </p>
          <button onClick={onClose} style={{
            padding: "12px 32px", background: "var(--navy)", color: "#fff",
            border: "none", borderRadius: "3px", fontSize: "13px",
            fontWeight: 600, letterSpacing: "1px", cursor: "pointer",
            fontFamily: "'Source Sans 3', sans-serif"
          }}>
            DONE
          </button>
        </div>
      </div>
    );
  }

  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    border: "1px solid var(--light-gray)",
    borderRadius: "3px",
    fontSize: "14px",
    fontFamily: "'Source Sans 3', sans-serif",
    background: "#fff",
    color: "var(--navy)",
    outline: "none",
    transition: "border-color 0.2s"
  };

  const labelStyle = {
    fontSize: "10px",
    fontWeight: 600,
    letterSpacing: "1px",
    textTransform: "uppercase",
    color: "var(--warm-gray)",
    display: "block",
    marginBottom: "5px"
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        background: "rgba(26,35,50,0.7)", backdropFilter: "blur(4px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000, padding: "20px", animation: "fadeIn 0.2s ease"
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "#fff", borderRadius: "4px", maxWidth: "520px",
          width: "100%", maxHeight: "85vh", overflowY: "auto",
          padding: "36px", animation: "scaleIn 0.25s ease", position: "relative"
        }}
      >
        <button onClick={onClose} style={{
          position: "absolute", top: "16px", right: "16px",
          background: "none", border: "none", fontSize: "24px",
          cursor: "pointer", color: "var(--warm-gray)", lineHeight: 1
        }}>×</button>
        
        <h2 style={{
          fontFamily: "'Playfair Display', serif", fontSize: "26px",
          fontWeight: 700, marginBottom: "6px", color: "var(--navy)"
        }}>
          Post a Suit
        </h2>
        <p style={{ color: "var(--warm-gray)", fontSize: "14px", marginBottom: "28px" }}>
          Share the details and connect with local buyers or swappers.
        </p>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div>
            <label style={labelStyle}>Listing Type</label>
            <div style={{ display: "flex", gap: "8px" }}>
              {[["swap", "Swap"], ["sale", "For Sale"], ["either", "Either"]].map(([val, label]) => (
                <button key={val}
                  onClick={() => setFormData(d => ({ ...d, type: val }))}
                  style={{
                    flex: 1, padding: "9px", border: "1px solid",
                    borderColor: formData.type === val ? "var(--navy)" : "var(--light-gray)",
                    background: formData.type === val ? "var(--navy)" : "#fff",
                    color: formData.type === val ? "#fff" : "var(--charcoal)",
                    borderRadius: "3px", fontSize: "13px", fontWeight: 500,
                    cursor: "pointer", fontFamily: "'Source Sans 3', sans-serif",
                    transition: "all 0.2s"
                  }}
                >{label}</button>
              ))}
            </div>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={labelStyle}>Brand</label>
              <input style={inputStyle} placeholder="e.g. Brooks Brothers"
                value={formData.brand}
                onChange={e => setFormData(d => ({ ...d, brand: e.target.value }))}
                onFocus={e => e.target.style.borderColor = "var(--gold)"}
                onBlur={e => e.target.style.borderColor = "var(--light-gray)"}
              />
            </div>
            <div>
              <label style={labelStyle}>Suit Name / Style</label>
              <input style={inputStyle} placeholder="e.g. Fitzgerald Fit"
                value={formData.title}
                onChange={e => setFormData(d => ({ ...d, title: e.target.value }))}
                onFocus={e => e.target.style.borderColor = "var(--gold)"}
                onBlur={e => e.target.style.borderColor = "var(--light-gray)"}
              />
            </div>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
            <div>
              <label style={labelStyle}>Size</label>
              <select style={{ ...inputStyle, cursor: "pointer" }}
                value={formData.size}
                onChange={e => setFormData(d => ({ ...d, size: e.target.value }))}
              >
                <option value="">Select</option>
                {["36R","38R","38L","40R","40L","42R","42L","44R","44L","46R","46L","48R","48L","50R","52R"].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Color</label>
              <input style={inputStyle} placeholder="e.g. Navy"
                value={formData.color}
                onChange={e => setFormData(d => ({ ...d, color: e.target.value }))}
                onFocus={e => e.target.style.borderColor = "var(--gold)"}
                onBlur={e => e.target.style.borderColor = "var(--light-gray)"}
              />
            </div>
            <div>
              <label style={labelStyle}>Condition</label>
              <select style={{ ...inputStyle, cursor: "pointer" }}
                value={formData.condition}
                onChange={e => setFormData(d => ({ ...d, condition: e.target.value }))}
              >
                {["Like New", "Excellent", "Good", "Fair"].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          
          {(formData.type === "sale" || formData.type === "either") && (
            <div>
              <label style={labelStyle}>Asking Price ($)</label>
              <input style={inputStyle} type="number" placeholder="e.g. 150"
                value={formData.price}
                onChange={e => setFormData(d => ({ ...d, price: e.target.value }))}
                onFocus={e => e.target.style.borderColor = "var(--gold)"}
                onBlur={e => e.target.style.borderColor = "var(--light-gray)"}
              />
            </div>
          )}
          
          <div>
            <label style={labelStyle}>Burlington Neighborhood</label>
            <select style={{ ...inputStyle, cursor: "pointer" }}
              value={formData.neighborhood}
              onChange={e => setFormData(d => ({ ...d, neighborhood: e.target.value }))}
            >
              <option value="">Select</option>
              {["Downtown", "Old North End", "New North End", "South End", "Hill Section", "Five Sisters", "Lakeside"].map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label style={labelStyle}>Description</label>
            <textarea
              style={{ ...inputStyle, minHeight: "90px", resize: "vertical" }}
              placeholder="Tell people about the suit — fit, fabric, why you're letting it go, what you're looking for in a swap..."
              value={formData.description}
              onChange={e => setFormData(d => ({ ...d, description: e.target.value }))}
              onFocus={e => e.target.style.borderColor = "var(--gold)"}
              onBlur={e => e.target.style.borderColor = "var(--light-gray)"}
            />
          </div>
          
          <button
            onClick={() => setSubmitted(true)}
            style={{
              width: "100%", padding: "14px", background: "var(--navy)",
              color: "#fff", border: "none", borderRadius: "3px",
              fontSize: "13px", fontWeight: 600, letterSpacing: "1.5px",
              textTransform: "uppercase", cursor: "pointer",
              fontFamily: "'Source Sans 3', sans-serif",
              transition: "background 0.2s", marginTop: "4px"
            }}
            onMouseEnter={e => e.currentTarget.style.background = "var(--burgundy)"}
            onMouseLeave={e => e.currentTarget.style.background = "var(--navy)"}
          >
            POST LISTING
          </button>
        </div>
      </div>
    </div>
  );
};

export default function BTVSuitSwap() {
  const [page, setPage] = useState("home");
  const [filter, setFilter] = useState("all");
  const [selectedListing, setSelectedListing] = useState(null);
  const [showPostForm, setShowPostForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = MOCK_LISTINGS.filter(l => {
    const matchesType = filter === "all" || l.type === filter || (filter === "swap" && l.type === "either") || (filter === "sale" && l.type === "either");
    const matchesSearch = !searchQuery || 
      l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.size.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.color.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <>
      <style>{FONTS_CSS}</style>
      
      {/* NAV */}
      <nav style={{
        background: "var(--navy)",
        padding: "0 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "64px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        borderBottom: "2px solid var(--gold)"
      }}>
        <div
          onClick={() => setPage("home")}
          style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "12px" }}
        >
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "22px",
            fontWeight: 700,
            color: "#fff",
            letterSpacing: "-0.5px"
          }}>
            BTV Suit Swap
          </span>
          <span style={{
            fontSize: "9px",
            letterSpacing: "2px",
            color: "var(--gold)",
            textTransform: "uppercase",
            fontWeight: 600,
            opacity: 0.9,
            marginTop: "2px"
          }}>
            BURLINGTON, VT
          </span>
        </div>
        
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          {[["home", "Listings"], ["events", "Events"], ["about", "How It Works"]].map(([key, label]) => (
            <span
              key={key}
              onClick={() => setPage(key)}
              style={{
                color: page === key ? "var(--gold)" : "rgba(255,255,255,0.65)",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.5px",
                cursor: "pointer",
                transition: "color 0.2s",
                paddingBottom: "2px",
                borderBottom: page === key ? "1px solid var(--gold)" : "1px solid transparent"
              }}
              onMouseEnter={e => { if (page !== key) e.currentTarget.style.color = "rgba(255,255,255,0.9)"; }}
              onMouseLeave={e => { if (page !== key) e.currentTarget.style.color = "rgba(255,255,255,0.65)"; }}
            >
              {label}
            </span>
          ))}
          
          <button
            onClick={() => setShowPostForm(true)}
            style={{
              padding: "8px 18px",
              background: "var(--burgundy)",
              color: "#fff",
              border: "none",
              borderRadius: "2px",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              cursor: "pointer",
              fontFamily: "'Source Sans 3', sans-serif",
              transition: "background 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.background = "var(--burgundy-light)"}
            onMouseLeave={e => e.currentTarget.style.background = "var(--burgundy)"}
          >
            + POST A SUIT
          </button>
        </div>
      </nav>
      
      {/* HERO - only on home */}
      {page === "home" && (
        <div style={{
          background: "var(--navy)",
          padding: "64px 40px 56px",
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{
            position: "absolute",
            top: "-50px", right: "-50px",
            width: "400px", height: "400px",
            background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
            opacity: 0.04
          }} />
          <div style={{
            position: "absolute",
            bottom: "-100px", left: "20%",
            width: "300px", height: "300px",
            background: "radial-gradient(circle, var(--burgundy) 0%, transparent 70%)",
            opacity: 0.06
          }} />
          
          <div style={{ maxWidth: "700px", position: "relative" }}>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "48px",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.15,
              marginBottom: "16px",
              animation: "fadeUp 0.6s ease both"
            }}>
              Swap suits, not stories<br/>
              <span style={{ color: "var(--gold)" }}>about shipping delays.</span>
            </h1>
            <p style={{
              fontSize: "17px",
              fontWeight: 300,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.7,
              maxWidth: "520px",
              animation: "fadeUp 0.6s ease 0.1s both"
            }}>
              Burlington's local suit marketplace. Try before you buy, trade what doesn't fit, and keep good suits in circulation. No shipping, no guesswork.
            </p>
            
            <div style={{ display: "flex", gap: "12px", marginTop: "28px", animation: "fadeUp 0.6s ease 0.2s both" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--gold-light)", fontWeight: 400 }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--forest)", display: "inline-block" }} />
                {MOCK_LISTINGS.length} suits listed
              </span>
              <span style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--gold-light)", fontWeight: 400 }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--burgundy)", display: "inline-block" }} />
                {MOCK_EVENTS.length} upcoming events
              </span>
            </div>
          </div>
        </div>
      )}
      
      {/* MAIN CONTENT */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 40px 80px" }}>
        
        {page === "home" && (
          <>
            {/* FILTERS */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "28px",
              flexWrap: "wrap",
              gap: "14px"
            }}>
              <div style={{ display: "flex", gap: "6px" }}>
                {[["all", "All"], ["swap", "Swaps"], ["sale", "For Sale"]].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setFilter(key)}
                    style={{
                      padding: "7px 18px",
                      background: filter === key ? "var(--navy)" : "transparent",
                      color: filter === key ? "#fff" : "var(--charcoal)",
                      border: "1px solid",
                      borderColor: filter === key ? "var(--navy)" : "var(--light-gray)",
                      borderRadius: "2px",
                      fontSize: "12px",
                      fontWeight: 500,
                      letterSpacing: "0.5px",
                      cursor: "pointer",
                      fontFamily: "'Source Sans 3', sans-serif",
                      transition: "all 0.2s"
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              
              <input
                type="text"
                placeholder="Search by brand, size, color..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  padding: "8px 16px",
                  border: "1px solid var(--light-gray)",
                  borderRadius: "3px",
                  fontSize: "13px",
                  fontFamily: "'Source Sans 3', sans-serif",
                  width: "280px",
                  outline: "none",
                  color: "var(--navy)",
                  background: "#fff",
                  transition: "border-color 0.2s"
                }}
                onFocus={e => e.target.style.borderColor = "var(--gold)"}
                onBlur={e => e.target.style.borderColor = "var(--light-gray)"}
              />
            </div>
            
            {/* LISTINGS GRID */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "20px"
            }}>
              {filtered.map((listing, i) => (
                <div key={listing.id} style={{ animationDelay: `${i * 0.08}s` }}>
                  <ListingCard listing={listing} onClick={setSelectedListing} />
                </div>
              ))}
            </div>
            
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 20px" }}>
                <p style={{ fontSize: "17px", color: "var(--warm-gray)", fontWeight: 300 }}>
                  No suits match that search. Try broadening your filters.
                </p>
              </div>
            )}
            
            {/* NEXT EVENT TEASER */}
            <div style={{ marginTop: "56px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <h2 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "var(--navy)"
                }}>
                  Next Event
                </h2>
                <span
                  onClick={() => setPage("events")}
                  style={{
                    fontSize: "13px",
                    color: "var(--burgundy)",
                    cursor: "pointer",
                    fontWeight: 500,
                    borderBottom: "1px solid transparent",
                    transition: "border-color 0.2s"
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--burgundy)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "transparent"}
                >
                  View all events →
                </span>
              </div>
              <EventCard event={MOCK_EVENTS[0]} />
            </div>
          </>
        )}
        
        {page === "events" && (
          <>
            <div style={{ marginBottom: "32px" }}>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "36px",
                fontWeight: 700,
                color: "var(--navy)",
                marginBottom: "8px"
              }}>
                Upcoming Events
              </h2>
              <p style={{ color: "var(--warm-gray)", fontSize: "15px", fontWeight: 300 }}>
                In-person swap meets and pop-ups around Burlington. Bring your suits, try on others, and connect with the community.
              </p>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {MOCK_EVENTS.map((event, i) => (
                <div key={event.id} style={{ animationDelay: `${i * 0.1}s` }}>
                  <EventCard event={event} />
                </div>
              ))}
            </div>
          </>
        )}
        
        {page === "about" && (
          <div style={{ maxWidth: "640px", animation: "fadeUp 0.5s ease both" }}>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "36px",
              fontWeight: 700,
              color: "var(--navy)",
              marginBottom: "8px"
            }}>
              How It Works
            </h2>
            <p style={{ color: "var(--warm-gray)", fontSize: "15px", fontWeight: 300, marginBottom: "40px" }}>
              BTV Suit Swap is Burlington's local marketplace for men's suits. No shipping, no guesswork — just neighbors helping neighbors look sharp.
            </p>
            
            {[
              { num: "01", title: "List Your Suit", desc: "Post photos and detailed measurements. Mark it as swap, for sale, or open to either. Be specific about fit — it helps people find you faster." },
              { num: "02", title: "Browse & Connect", desc: "Search by size, brand, color, or neighborhood. When you find something, message the owner to arrange a local meetup." },
              { num: "03", title: "Try It On, In Person", desc: "Meet up in Burlington. Try the suit on. If it fits and you're both happy, swap or buy right there. No returns headaches." },
              { num: "04", title: "Join a Swap Event", desc: "Come to our community events at local venues. Bring suits on hangers, browse what others brought, and try things on in a social setting." }
            ].map((step, i) => (
              <div
                key={step.num}
                style={{
                  display: "flex",
                  gap: "24px",
                  marginBottom: "36px",
                  animation: "fadeUp 0.5s ease both",
                  animationDelay: `${i * 0.1}s`
                }}
              >
                <span style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "40px",
                  fontWeight: 700,
                  color: "var(--cream-dark)",
                  lineHeight: 1,
                  minWidth: "50px"
                }}>
                  {step.num}
                </span>
                <div>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "20px",
                    fontWeight: 600,
                    color: "var(--navy)",
                    marginBottom: "6px"
                  }}>
                    {step.title}
                  </h3>
                  <p style={{
                    fontSize: "14px",
                    lineHeight: 1.7,
                    color: "var(--charcoal)",
                    fontWeight: 300
                  }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
            
            <div style={{
              background: "var(--navy)",
              borderRadius: "3px",
              padding: "32px",
              marginTop: "48px",
              position: "relative",
              overflow: "hidden"
            }}>
              <div style={{
                position: "absolute", top: 0, right: 0,
                width: "200px", height: "200px",
                background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
                opacity: 0.06
              }} />
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "22px",
                fontWeight: 600,
                color: "#fff",
                marginBottom: "8px"
              }}>
                Why local?
              </h3>
              <p style={{
                fontSize: "14px", lineHeight: 1.8, color: "rgba(255,255,255,0.7)",
                fontWeight: 300, maxWidth: "500px"
              }}>
                Suits are personal. Sizes lie. A 42R from SuitSupply fits nothing like a 42R from Brooks Brothers. 
                The only way to know if a suit works is to put it on. That's why we keep everything in Burlington — 
                so you can try before you commit, meet the person you're buying from, and keep good suits 
                out of landfills and in local closets.
              </p>
            </div>
          </div>
        )}
      </div>
      
      {/* FOOTER */}
      <footer style={{
        background: "var(--navy)",
        padding: "32px 40px",
        borderTop: "2px solid var(--gold)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px"
      }}>
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "16px",
          color: "#fff",
          fontWeight: 600
        }}>
          BTV Suit Swap
        </span>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", fontWeight: 300 }}>
          A community project for Burlington, Vermont. Keep suits local.
        </p>
      </footer>
      
      {/* MODALS */}
      {selectedListing && <ListingModal listing={selectedListing} onClose={() => setSelectedListing(null)} />}
      {showPostForm && <PostListingForm onClose={() => setShowPostForm(false)} />}
    </>
  );
}
