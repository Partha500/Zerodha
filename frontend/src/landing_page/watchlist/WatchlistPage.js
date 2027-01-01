import React, { useState, useEffect } from "react";

const DEFAULT_STOCKS = [
  { symbol: "INFY", exchange: "NSE", price: 1555.45, percent: -1.60 },
  { symbol: "ONGC", exchange: "NSE", price: 116.80, percent: -0.09 },
  { symbol: "TCS", exchange: "NSE", price: 3194.80, percent: -0.25 },
  { symbol: "KPITTECH", exchange: "NSE", price: 266.45, percent: 3.54 },
  { symbol: "QUICKHEAL", exchange: "NSE", price: 308.55, percent: -0.15 },
  { symbol: "WIPRO", exchange: "NSE", price: 577.75, percent: 0.32 },
  { symbol: "M&M", exchange: "NSE", price: 779.80, percent: -0.01 },
  { symbol: "RELIANCE", exchange: "NSE", price: 2112.40, percent: 1.44 },
  { symbol: "HDFCBANK", exchange: "NSE", price: 1522.35, percent: 0.11 }
];

const STORAGE_KEY = "zerodha_clone_watchlist";

function loadWatchlist() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_STOCKS;
}

function WatchlistPage() {
  const [stocks, setStocks] = useState(loadWatchlist);
  const [search, setSearch] = useState("");
  const [newSymbol, setNewSymbol] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [orderStock, setOrderStock] = useState(null);
  const [orderSide, setOrderSide] = useState("BUY");
  const [orderQty, setOrderQty] = useState(1);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stocks));
    } catch {
      // ignore storage errors
    }
  }, [stocks]);

  const filtered = stocks.filter((s) =>
    s.symbol.toLowerCase().includes(search.trim().toLowerCase())
  );

  function showToast(text, type = "success") {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3000);
  }

  function handleAddStock(e) {
    e.preventDefault();
    const sym = newSymbol.trim().toUpperCase();
    const price = parseFloat(newPrice);
    if (!sym || Number.isNaN(price) || price <= 0) return;
    if (stocks.some((s) => s.symbol === sym)) {
      showToast(`${sym} is already in your watchlist.`, "warning");
      return;
    }
    setStocks([{ symbol: sym, exchange: "NSE", price, percent: 0.0 }, ...stocks]);
    setNewSymbol("");
    setNewPrice("");
    showToast(`Added ${sym} to watchlist.`);
  }

  function handleRemove(symbol) {
    setStocks(stocks.filter((s) => s.symbol !== symbol));
    showToast(`Removed ${symbol} from watchlist.`, "secondary");
  }

  function openOrder(stock, side) {
    setOrderStock(stock);
    setOrderSide(side);
    setOrderQty(1);
  }

  function handlePlaceOrder(e) {
    e.preventDefault();
    const qty = Math.max(1, parseInt(orderQty, 10) || 1);
    const total = (orderStock.price * qty).toFixed(2);
    showToast(
      `Demo ${orderSide} order placed: ${qty} × ${orderStock.symbol} (₹${total})`
    );
    setOrderStock(null);
  }

  function handleReset() {
    setStocks(DEFAULT_STOCKS);
    showToast("Watchlist reset to default stocks.", "info");
  }

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card shadow-sm border">
            <div className="card-header bg-white d-flex justify-content-between align-items-center py-3">
              <span className="fw-semibold">Watchlist</span>
              <span className="text-muted small">{stocks.length} / 50</span>
            </div>

            <div className="p-2 border-bottom bg-light">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Search eg: infy, tcs, reliance..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <ul className="list-group list-group-flush">
              {filtered.length === 0 ? (
                <li className="list-group-item text-center text-muted py-4 small">
                  No matching stocks found.
                </li>
              ) : (
                filtered.map((stock) => {
                  const isDown = stock.percent < 0;
                  return (
                    <li
                      key={stock.symbol}
                      className="list-group-item d-flex justify-content-between align-items-center py-2 px-3 watchlist-row"
                    >
                      <div>
                        <span
                          className={
                            "fw-semibold small " +
                            (isDown ? "text-danger" : "text-success")
                          }
                        >
                          {stock.symbol}
                        </span>
                        <span className="text-muted ms-2" style={{ fontSize: "11px" }}>
                          {stock.exchange}
                        </span>
                      </div>

                      <div className="d-flex align-items-center gap-3">
                        <div className="text-end" style={{ fontSize: "13px" }}>
                          <span className="me-2">
                            {stock.price.toFixed(2)}
                          </span>
                          <span
                            className={isDown ? "text-danger" : "text-success"}
                            style={{ fontSize: "12px" }}
                          >
                            {isDown ? "" : "+"}
                            {stock.percent.toFixed(2)}%{" "}
                            <i
                              className={
                                "fa " + (isDown ? "fa-caret-down" : "fa-caret-up")
                              }
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        <div className="btn-group btn-group-sm" role="group">
                          <button
                            type="button"
                            className="btn btn-primary py-0 px-2"
                            onClick={() => openOrder(stock, "BUY")}
                            title="Buy (Demo)"
                          >
                            B
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger py-0 px-2"
                            onClick={() => openOrder(stock, "SELL")}
                            title="Sell (Demo)"
                          >
                            S
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-secondary py-0 px-2"
                            onClick={() => handleRemove(stock.symbol)}
                            title="Remove"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })
              )}
            </ul>

            <div className="card-footer bg-white text-end py-2">
              <button
                type="button"
                className="btn btn-link btn-sm text-decoration-none p-0"
                onClick={handleReset}
              >
                Reset defaults
              </button>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          {toast && (
            <div className={`alert alert-${toast.type} py-2 small`} role="alert">
              {toast.text}
            </div>
          )}

          <div className="card shadow-sm border mb-4">
            <div className="card-body p-4">
              <h5 className="card-title mb-1">Add stock to watchlist</h5>
              <p className="text-muted small mb-3">
                Frontend-only demo — changes are saved in your browser using{" "}
                <code>localStorage</code>.
              </p>
              <form className="row g-2" onSubmit={handleAddStock}>
                <div className="col-sm-5">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Symbol (e.g. TATAMOTORS)"
                    value={newSymbol}
                    onChange={(e) => setNewSymbol(e.target.value)}
                    required
                  />
                </div>
                <div className="col-sm-4">
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    className="form-control"
                    placeholder="Price (₹)"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    required
                  />
                </div>
                <div className="col-sm-3">
                  <button type="submit" className="btn btn-primary w-100">
                    Add
                  </button>
                </div>
              </form>
            </div>
          </div>

          {orderStock ? (
            <div className="card shadow-sm border border-primary">
              <div
                className={
                  "card-header text-white d-flex justify-content-between align-items-center " +
                  (orderSide === "BUY" ? "bg-primary" : "bg-danger")
                }
              >
                <span>
                  {orderSide} {orderStock.symbol} · {orderStock.exchange}
                </span>
                <span className="small">₹{orderStock.price.toFixed(2)}</span>
              </div>
              <form className="card-body p-4" onSubmit={handlePlaceOrder}>
                <div className="row align-items-end g-3">
                  <div className="col-sm-4">
                    <label className="form-label small fw-semibold" htmlFor="qty">
                      Quantity
                    </label>
                    <input
                      id="qty"
                      type="number"
                      min="1"
                      className="form-control"
                      value={orderQty}
                      onChange={(e) => setOrderQty(e.target.value)}
                    />
                  </div>
                  <div className="col-sm-8 text-sm-end">
                    <div className="text-muted small">Estimated value</div>
                    <div className="fs-5 fw-semibold">
                      ₹{(orderStock.price * Math.max(1, parseInt(orderQty, 10) || 1)).toFixed(2)}
                    </div>
                  </div>
                </div>
                <div className="d-flex gap-2 mt-4">
                  <button
                    type="submit"
                    className={
                      "btn " + (orderSide === "BUY" ? "btn-primary" : "btn-danger")
                    }
                  >
                    Place Demo {orderSide}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setOrderStock(null)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="card border bg-light">
              <div className="card-body p-4 text-muted small">
                Click <strong>B</strong> (Buy) or <strong>S</strong> (Sell) on any
                stock in the watchlist to try the demo order panel.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default WatchlistPage;
