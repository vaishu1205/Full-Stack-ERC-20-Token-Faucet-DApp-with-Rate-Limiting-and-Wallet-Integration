// // import { useEffect, useState } from "react";
// // import { connectWallet } from "./utils/wallet";
// // import {
// //   getBalance,
// //   canClaim,
// //   getRemainingAllowance,
// //   requestTokens,
// // } from "./utils/contracts";

// // function shortAddress(addr) {
// //   return addr.slice(0, 6) + "..." + addr.slice(-4);
// // }

// // function formatTokens(value) {
// //   return Number(value) / 1e18;
// // }

// // function App() {
// //   const [address, setAddress] = useState(null);
// //   const [balance, setBalance] = useState("0");
// //   const [eligible, setEligible] = useState(false);
// //   const [remaining, setRemaining] = useState("0");
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState("");

// //   const loadData = async (addr) => {
// //     const bal = await getBalance(addr);
// //     const can = await canClaim(addr);
// //     const rem = await getRemainingAllowance(addr);

// //     setBalance(bal);
// //     setEligible(can);
// //     setRemaining(rem);
// //   };

// //   const handleConnect = async () => {
// //     try {
// //       const addr = await connectWallet();
// //       setAddress(addr);
// //       await loadData(addr);
// //     } catch (err) {
// //       setError(err.message);
// //     }
// //   };

// //   const handleClaim = async () => {
// //     try {
// //       setLoading(true);
// //       setError("");
// //       setSuccess("");

// //       const txHash = await requestTokens();
// //       setSuccess(`Tokens claimed successfully. Tx: ${txHash}`);

// //       await loadData(address);
// //     } catch (err) {
// //       setError(err.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     if (address) {
// //       loadData(address);
// //     }
// //   }, [address]);

// //   const styles = {
// //     page: {
// //       minHeight: "100vh",
// //       display: "flex",
// //       alignItems: "center",
// //       justifyContent: "center",
// //       background: "#f5f7fb",
// //       fontFamily: "Inter, system-ui, sans-serif",
// //     },
// //     card: {
// //       width: "420px",
// //       background: "#ffffff",
// //       borderRadius: "12px",
// //       padding: "32px",
// //       boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
// //     },
// //     title: {
// //       marginBottom: "24px",
// //       fontSize: "24px",
// //       fontWeight: "600",
// //       textAlign: "center",
// //     },
// //     section: {
// //       marginBottom: "16px",
// //     },
// //     label: {
// //       fontSize: "12px",
// //       color: "#6b7280",
// //       marginBottom: "4px",
// //     },
// //     value: {
// //       fontSize: "14px",
// //       wordBreak: "break-all",
// //     },
// //     primaryButton: {
// //       width: "100%",
// //       padding: "12px",
// //       marginTop: "16px",
// //       background: "#4f46e5",
// //       color: "#ffffff",
// //       border: "none",
// //       borderRadius: "8px",
// //       fontSize: "14px",
// //       fontWeight: "500",
// //       cursor: "pointer",
// //       transition: "all 0.2s ease",
// //     },
// //     error: {
// //       marginTop: "16px",
// //       color: "#dc2626",
// //       fontSize: "13px",
// //     },
// //     success: {
// //       marginTop: "16px",
// //       color: "#16a34a",
// //       fontSize: "13px",
// //     },
// //   };

// //   return (
// //     <div style={styles.page}>
// //       <div style={styles.card}>
// //         <h1 style={styles.title}>ERC-20 Faucet</h1>

// //         {!address && (
// //           <button style={styles.primaryButton} onClick={handleConnect}>
// //             Connect Wallet
// //           </button>
// //         )}

// //         {address && (
// //           <>
// //             <div style={styles.section}>
// //               <div style={styles.label}>Wallet</div>
// //               <div style={styles.value}>{shortAddress(address)}</div>
// //             </div>

// //             <div style={styles.section}>
// //               <div style={styles.label}>Token Balance</div>
// //               <div style={styles.value}>{formatTokens(balance)} FCT</div>
// //             </div>

// //             <div style={styles.section}>
// //               <div style={styles.label}>Claim Status</div>
// //               <div style={styles.value}>
// //                 {eligible ? "Ready to claim" : "Cooldown in progress"}
// //               </div>
// //             </div>

// //             <div style={styles.section}>
// //               <div style={styles.label}>Remaining Allowance</div>
// //               <div style={styles.value}>{formatTokens(remaining)} FCT</div>
// //             </div>
// //             <button
// //               style={{
// //                 ...styles.primaryButton,
// //                 opacity: !eligible || loading ? 0.5 : 1,
// //                 cursor: !eligible || loading ? "not-allowed" : "pointer",
// //               }}
// //               onClick={handleClaim}
// //               disabled={!eligible || loading}
// //             >
// //               {loading ? "Claiming..." : "Request Tokens"}
// //             </button>
// //           </>
// //         )}

// //         {error && <p style={styles.error}>{error}</p>}
// //         {success && <p style={styles.success}>{success}</p>}
// //       </div>
// //     </div>
// //   );
// // }

// // export default App;

// import { useEffect, useState } from "react";
// import { connectWallet } from "./utils/wallet";
// import {
//   getBalance,
//   canClaim,
//   getRemainingAllowance,
//   requestTokens,
// } from "./utils/contracts";
// import "./App.css";

// function shortAddress(addr) {
//   return addr.slice(0, 6) + "..." + addr.slice(-4);
// }

// function formatTokens(value) {
//   return Number(value) / 1e18;
// }

// function App() {
//   const [address, setAddress] = useState(null);
//   const [balance, setBalance] = useState("0");
//   const [eligible, setEligible] = useState(false);
//   const [remaining, setRemaining] = useState("0");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const loadData = async (addr) => {
//     const bal = await getBalance(addr);
//     const can = await canClaim(addr);
//     const rem = await getRemainingAllowance(addr);

//     setBalance(bal);
//     setEligible(can);
//     setRemaining(rem);
//   };

//   const handleConnect = async () => {
//     try {
//       const addr = await connectWallet();
//       setAddress(addr);
//       await loadData(addr);
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handleClaim = async () => {
//     try {
//       setLoading(true);
//       setError("");
//       setSuccess("");

//       const txHash = await requestTokens();
//       setSuccess(`Tokens claimed successfully. Tx: ${txHash}`);

//       await loadData(address);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (address) {
//       loadData(address);
//     }
//   }, [address]);

//   return (
//     <div className="app-container">
//       <div className="background-gradient"></div>
//       <div className="background-shapes">
//         <div className="shape shape-1"></div>
//         <div className="shape shape-2"></div>
//         <div className="shape shape-3"></div>
//       </div>

//       <div className="content-wrapper">
//         <div className="glass-card">
//           <div className="card-header">
//             <div className="logo-container">
//               <div className="logo-icon">
//                 <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
//                   <circle cx="16" cy="16" r="14" fill="url(#gradient1)" />
//                   <path
//                     d="M16 8v8l6 3"
//                     stroke="white"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                   />
//                   <defs>
//                     <linearGradient
//                       id="gradient1"
//                       x1="2"
//                       y1="2"
//                       x2="30"
//                       y2="30"
//                     >
//                       <stop offset="0%" stopColor="#8B5CF6" />
//                       <stop offset="100%" stopColor="#3B82F6" />
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </div>
//               <h1 className="app-title">ERC-20 Faucet</h1>
//             </div>
//             <p className="app-subtitle">Get test tokens instantly</p>
//           </div>

//           {!address && (
//             <div className="connect-section">
//               <div className="connect-illustration">
//                 <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
//                   <circle
//                     cx="60"
//                     cy="60"
//                     r="50"
//                     fill="url(#gradient2)"
//                     opacity="0.1"
//                   />
//                   <path
//                     d="M40 60h40M60 40v40"
//                     stroke="url(#gradient2)"
//                     strokeWidth="3"
//                     strokeLinecap="round"
//                   />
//                   <defs>
//                     <linearGradient
//                       id="gradient2"
//                       x1="0"
//                       y1="0"
//                       x2="120"
//                       y2="120"
//                     >
//                       <stop offset="0%" stopColor="#8B5CF6" />
//                       <stop offset="100%" stopColor="#3B82F6" />
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </div>
//               <p className="connect-text">Connect your wallet to get started</p>
//               <button className="primary-button" onClick={handleConnect}>
//                 <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
//                   <path
//                     d="M17 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-3"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                   />
//                   <path
//                     d="M12 10h7m0 0l-3-3m3 3l-3 3"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//                 Connect Wallet
//               </button>
//             </div>
//           )}

//           {address && (
//             <div className="wallet-section">
//               <div className="info-grid">
//                 <div className="info-card">
//                   <div className="info-header">
//                     <svg
//                       className="info-icon"
//                       width="16"
//                       height="16"
//                       viewBox="0 0 16 16"
//                       fill="none"
//                     >
//                       <path
//                         d="M14 7.5V4.5a1 1 0 00-1-1H3a1 1 0 00-1 1v7a1 1 0 001 1h6"
//                         stroke="currentColor"
//                         strokeWidth="1.5"
//                         strokeLinecap="round"
//                       />
//                       <circle
//                         cx="12"
//                         cy="11"
//                         r="3"
//                         stroke="currentColor"
//                         strokeWidth="1.5"
//                       />
//                     </svg>
//                     <span className="info-label">Wallet Address</span>
//                   </div>
//                   <div className="info-value address-value">
//                     {shortAddress(address)}
//                     <div className="connected-badge">
//                       <span className="pulse-dot"></span>
//                       Connected
//                     </div>
//                   </div>
//                 </div>

//                 <div className="info-card highlight">
//                   <div className="info-header">
//                     <svg
//                       className="info-icon"
//                       width="16"
//                       height="16"
//                       viewBox="0 0 16 16"
//                       fill="none"
//                     >
//                       <circle
//                         cx="8"
//                         cy="8"
//                         r="6"
//                         stroke="currentColor"
//                         strokeWidth="1.5"
//                       />
//                       <path
//                         d="M8 5v3l2 2"
//                         stroke="currentColor"
//                         strokeWidth="1.5"
//                         strokeLinecap="round"
//                       />
//                     </svg>
//                     <span className="info-label">Token Balance</span>
//                   </div>
//                   <div className="info-value balance-value">
//                     {formatTokens(balance).toLocaleString("en-US", {
//                       maximumFractionDigits: 4,
//                     })}
//                     <span className="token-symbol">FCT</span>
//                   </div>
//                 </div>

//                 <div className="info-card">
//                   <div className="info-header">
//                     <svg
//                       className="info-icon"
//                       width="16"
//                       height="16"
//                       viewBox="0 0 16 16"
//                       fill="none"
//                     >
//                       <path
//                         d="M8 14A6 6 0 108 2a6 6 0 000 12z"
//                         stroke="currentColor"
//                         strokeWidth="1.5"
//                       />
//                       <path
//                         d="M8 5v3l2 1.5"
//                         stroke="currentColor"
//                         strokeWidth="1.5"
//                         strokeLinecap="round"
//                       />
//                     </svg>
//                     <span className="info-label">Claim Status</span>
//                   </div>
//                   <div className="info-value">
//                     <span
//                       className={`status-badge ${
//                         eligible ? "ready" : "cooldown"
//                       }`}
//                     >
//                       <span className="status-dot"></span>
//                       {eligible ? "Ready to claim" : "Cooldown active"}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="info-card">
//                   <div className="info-header">
//                     <svg
//                       className="info-icon"
//                       width="16"
//                       height="16"
//                       viewBox="0 0 16 16"
//                       fill="none"
//                     >
//                       <path
//                         d="M4 8h8M8 4v8"
//                         stroke="currentColor"
//                         strokeWidth="1.5"
//                         strokeLinecap="round"
//                       />
//                     </svg>
//                     <span className="info-label">Remaining Allowance</span>
//                   </div>
//                   <div className="info-value">
//                     {formatTokens(remaining).toLocaleString("en-US", {
//                       maximumFractionDigits: 4,
//                     })}
//                     <span className="token-symbol">FCT</span>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 className={`claim-button ${
//                   !eligible || loading ? "disabled" : ""
//                 }`}
//                 onClick={handleClaim}
//                 disabled={!eligible || loading}
//               >
//                 {loading ? (
//                   <>
//                     <div className="spinner"></div>
//                     Processing...
//                   </>
//                 ) : (
//                   <>
//                     <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
//                       <path
//                         d="M10 4v12m6-6H4"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                       />
//                     </svg>
//                     Request Tokens
//                   </>
//                 )}
//               </button>
//             </div>
//           )}

//           {error && (
//             <div className="alert error-alert">
//               <svg
//                 className="alert-icon"
//                 width="20"
//                 height="20"
//                 viewBox="0 0 20 20"
//                 fill="none"
//               >
//                 <circle
//                   cx="10"
//                   cy="10"
//                   r="8"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                 />
//                 <path
//                   d="M10 6v4M10 14h.01"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                 />
//               </svg>
//               <span>{error}</span>
//             </div>
//           )}

//           {success && (
//             <div className="alert success-alert">
//               <svg
//                 className="alert-icon"
//                 width="20"
//                 height="20"
//                 viewBox="0 0 20 20"
//                 fill="none"
//               >
//                 <circle
//                   cx="10"
//                   cy="10"
//                   r="8"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                 />
//                 <path
//                   d="M6 10l3 3 5-6"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//               <span>{success}</span>
//             </div>
//           )}
//         </div>

//         <footer className="footer">
//           <p>Powered by Ethereum • Secure & Decentralized</p>
//         </footer>
//       </div>
//     </div>
//   );
// }

// export default App;

import { useEffect, useState } from "react";
import { connectWallet } from "./utils/wallet";
import {
  getBalance,
  canClaim,
  getRemainingAllowance,
  requestTokens,
} from "./utils/contracts";
import "./App.css";

function shortAddress(addr) {
  return addr.slice(0, 6) + "..." + addr.slice(-4);
}

function formatTokens(value) {
  return Number(value) / 1e18;
}

function App() {
  const [address, setAddress] = useState(null);
  const [balance, setBalance] = useState("0");
  const [eligible, setEligible] = useState(false);
  const [remaining, setRemaining] = useState("0");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadData = async (addr) => {
    const bal = await getBalance(addr);
    const can = await canClaim(addr);
    const rem = await getRemainingAllowance(addr);

    setBalance(bal);
    setEligible(can);
    setRemaining(rem);
  };

  const handleConnect = async () => {
    try {
      const addr = await connectWallet();
      setAddress(addr);
      await loadData(addr);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleClaim = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const txHash = await requestTokens();
      setSuccess(`Tokens claimed successfully. Tx: ${txHash}`);

      await loadData(address);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (address) {
      loadData(address);
    }
  }, [address]);

  return (
    <div className="app-container">
      <div className="background-gradient"></div>
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="content-wrapper">
        <div className="glass-card">
          <div className="card-header">
            <div className="logo-container">
              <div className="logo-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="14" fill="url(#gradient1)" />
                  <path
                    d="M16 8v8l6 3"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="gradient1"
                      x1="2"
                      y1="2"
                      x2="30"
                      y2="30"
                    >
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h1 className="app-title">ERC-20 Faucet</h1>
            </div>
            <p className="app-subtitle">Get test tokens instantly</p>
          </div>

          {!address && (
            <div className="connect-section">
              <div className="connect-illustration">
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="url(#gradient2)"
                    opacity="0.1"
                  />
                  <rect
                    x="30"
                    y="40"
                    width="60"
                    height="45"
                    rx="8"
                    stroke="url(#gradient2)"
                    strokeWidth="3"
                    fill="none"
                  />
                  <path
                    d="M30 55h60"
                    stroke="url(#gradient2)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="75" cy="67" r="5" fill="url(#gradient2)" />
                  <path
                    d="M40 48h25M40 52h15"
                    stroke="url(#gradient2)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                  <defs>
                    <linearGradient
                      id="gradient2"
                      x1="0"
                      y1="0"
                      x2="120"
                      y2="120"
                    >
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <p className="connect-text">Connect your wallet to get started</p>
              <button className="primary-button" onClick={handleConnect}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect
                    x="3"
                    y="5"
                    width="14"
                    height="11"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M3 8h14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="14" cy="12" r="1.5" fill="currentColor" />
                </svg>
                Connect Wallet
              </button>
            </div>
          )}

          {address && (
            <div className="wallet-section">
              <div className="info-grid">
                <div className="info-card">
                  <div className="info-header">
                    <svg
                      className="info-icon"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M14 7.5V4.5a1 1 0 00-1-1H3a1 1 0 00-1 1v7a1 1 0 001 1h6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="12"
                        cy="11"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <span className="info-label">Wallet Address</span>
                  </div>
                  <div className="info-value address-value">
                    {shortAddress(address)}
                    <div className="connected-badge">
                      <span className="pulse-dot"></span>
                      Connected
                    </div>
                  </div>
                </div>

                <div className="info-card highlight">
                  <div className="info-header">
                    <svg
                      className="info-icon"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <circle
                        cx="8"
                        cy="8"
                        r="6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M8 5v3l2 2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="info-label">Token Balance</span>
                  </div>
                  <div className="info-value balance-value">
                    {formatTokens(balance).toLocaleString("en-US", {
                      maximumFractionDigits: 4,
                    })}
                    <span className="token-symbol">FCT</span>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-header">
                    <svg
                      className="info-icon"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M8 14A6 6 0 108 2a6 6 0 000 12z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M8 5v3l2 1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="info-label">Claim Status</span>
                  </div>
                  <div className="info-value">
                    <span
                      className={`status-badge ${
                        eligible ? "ready" : "cooldown"
                      }`}
                    >
                      <span className="status-dot"></span>
                      {eligible ? "Ready to claim" : "Cooldown active"}
                    </span>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-header">
                    <svg
                      className="info-icon"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M4 8h8M8 4v8"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="info-label">Remaining Allowance</span>
                  </div>
                  <div className="info-value">
                    {formatTokens(remaining).toLocaleString("en-US", {
                      maximumFractionDigits: 4,
                    })}
                    <span className="token-symbol">FCT</span>
                  </div>
                </div>
              </div>

              <button
                className={`claim-button ${
                  !eligible || loading ? "disabled" : ""
                }`}
                onClick={handleClaim}
                disabled={!eligible || loading}
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M10 4v12m6-6H4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    Request Tokens
                  </>
                )}
              </button>
            </div>
          )}

          {error && (
            <div className="alert error-alert">
              <svg
                className="alert-icon"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M10 6v4M10 14h.01"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="alert success-alert">
              <svg
                className="alert-icon"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M6 10l3 3 5-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{success}</span>
            </div>
          )}
        </div>

        <footer className="footer">
          <p>Powered by Ethereum • Secure & Decentralized</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
