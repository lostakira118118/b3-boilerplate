'use client';

import {
    B3Provider,
    SignInWithB3,
    useB3,
    useAccountAssets
  } from "@b3dotfun/sdk/global-account/react";
  
  function EcommerceApp() {
    return (
      <B3Provider environment="production" partnerId="68b6cf34-2699-42f6-8cbc-0d5ea40c6b52" theme="light">
        <ShopContainer />
      </B3Provider>
    );
  }
  
  function ShopContainer() {
    const { isAuthenticated } = useB3();
  
    return (
      <div className="shop-container">
        <header className="shop-header">
          <h1>🛍️ B3 NFT Marketplace</h1>
          <UserSection />
        </header>
  
        <main>
          {isAuthenticated ? (
            <AuthenticatedShop />
          ) : (
            <GuestShop />
          )}
        </main>
      </div>
    );
  }
  
  function UserSection() {
    const { account, isAuthenticated, signOut } = useB3();
  
    return (
      <div className="user-section">
        {isAuthenticated ? (
          <div className="user-menu">
            <img src={account?.avatarUrl} alt="Profile" className="avatar" />
            <div className="dropdown">
              <span>{account?.displayName}</span>
              <div className="dropdown-content">
                <button>My Collection</button>
                <button>Purchase History</button>
                <button onClick={signOut}>Sign Out</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="auth-buttons">
            <SignInWithB3
              provider={{ strategy: "google" }}
              partnerId="nft-marketplace"
              onLoginSuccess={(account) => {
                console.log("Welcome to the marketplace:", account.displayName);
              }}
            />
          </div>
        )}
      </div>
    );
  }
  
  function AuthenticatedShop() {
    const { assets } = useAccountAssets();
  
    return (
      <div className="authenticated-shop">
        <section className="user-collection">
          <h2>Your Collection</h2>
          <div className="asset-grid">
            {assets?.map((asset) => (
              <div key={asset.id} className="asset-card">
                <img src={asset.imageUrl} alt={asset.name} />
                <h3>{asset.name}</h3>
                <p className="price">{asset.value} {asset.currency}</p>
              </div>
            ))}
          </div>
        </section>
  
        <section className="marketplace">
          <h2>Marketplace</h2>
          <MarketplaceGrid />
        </section>
      </div>
    );
  }
  
  function GuestShop() {
    return (
      <div className="guest-shop">
        <section className="hero">
          <h2>Discover Amazing NFTs</h2>
          <p>Sign in to start collecting and trading</p>
          
          <SignInWithB3
            provider={{ strategy: "google" }}
            partnerId="nft-marketplace"
            onLoginSuccess={() => {
              console.log("User joined the marketplace!");
            }}
          />
        </section>
  
        <section className="featured">
          <h2>Featured Collections</h2>
          <MarketplaceGrid />
        </section>
      </div>
    );
  }
  
  function MarketplaceGrid() {
    // Mock marketplace items
    const items = [
      { id: 1, name: "Cool NFT #1", price: "0.1 ETH", image: "/nft1.jpg" },
      { id: 2, name: "Rare Item #42", price: "0.5 ETH", image: "/nft2.jpg" },
      // ... more items
    ];
  
    return (
      <div className="marketplace-grid">
        {items.map((item) => (
          <div key={item.id} className="marketplace-item">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="price">{item.price}</p>
            <button className="buy-btn">Buy Now</button>
          </div>
        ))}
      </div>
    );
  }
  
  export default EcommerceApp;