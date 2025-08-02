import React, { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Twitter, Send, BarChart3, ExternalLink, Copy, CheckCircle } from 'lucide-react';
import './App.css';

// Import images
import heroImage from './assets/stickfather_hero.png';
import logoImage from './assets/the_stickfather_logo.png';
import twitterIcon from './assets/stickfather_icon_twitter.png';
import telegramIcon from './assets/stickfather_icon_telegram.png';
import dexscreenerIcon from './assets/stickfather_icon_dexscreener.png';

function App() {
  const [copied, setCopied] = useState(false);
  const contractAddress = "";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <img src={logoImage} alt="The Stickfather" className="h-8 w-8" />
            <span className="text-xl font-bold gold-text">The Stickfather</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <button onClick={() => scrollToSection('about')} className="hover:text-primary transition-colors">About</button>
            <button onClick={() => scrollToSection('tokenomics')} className="hover:text-primary transition-colors">Tokenomics</button>
            <button onClick={() => scrollToSection('roadmap')} className="hover:text-primary transition-colors">Roadmap</button>
            <button onClick={() => scrollToSection('community')} className="hover:text-primary transition-colors">Community</button>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground hover-glow">
            BUY $TSF
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 mafia-gradient venetian-blinds"></div>
        <div className="relative z-10 text-center px-4">
          <div className="mb-8">
            <img 
              src={heroImage} 
              alt="The Stickfather" 
              className="mx-auto max-w-2xl w-full h-auto stickman-animation shadow-mafia rounded-lg"
            />
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-4 gold-text">
            The Stickfather
          </h1>
          <p className="text-2xl md:text-3xl mb-2 text-muted-foreground typewriter">
            Don of the Blockchain
          </p>
          <p className="text-lg md:text-xl mb-8 text-muted-foreground">
            "An offer the crypto world can't refuse"
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Badge variant="secondary" className="text-lg px-4 py-2 bg-primary/20 text-primary border-primary">
              $TSF
            </Badge>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground hover-glow text-xl px-8 py-4">
              BUY $TSF NOW
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 gold-text">
            Meet The Don
          </h2>
          <Card className="bg-card/50 backdrop-blur-sm border-border shadow-mafia">
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed mb-6">
                In the shadowy corners of the blockchain, where memes become legends and tokens turn into empires, 
                there emerges a figure of unparalleled influence. The Stickfather - a simple stick figure who rose 
                from the digital streets to become the most respected Don in the crypto underworld.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Born from the classic internet culture of stick figure animations and forged in the fires of meme 
                coin mania, The Stickfather represents the perfect fusion of old-school internet nostalgia and 
                cutting-edge Web3 innovation. This isn't just another token - it's a family business.
              </p>
              <p className="text-lg leading-relaxed">
                Like the great Dons before him, The Stickfather operates with a code of honor: loyalty to the 
                community, respect for the blockchain, and an unwavering commitment to making his family (holders) prosper.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tokenomics Section */}
      <section id="tokenomics" className="py-20 px-4 bg-secondary/20">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 gold-text">
            The Family Business
          </h2>
          <div className="grid md:grid-cols-1 gap-8">
            <Card className="bg-card/50 backdrop-blur-sm border-border shadow-mafia mx-auto max-w-md">
              <CardHeader>
                <CardTitle className="text-2xl gold-text">Token Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Total Supply:</span>
                    <span className="font-bold">1,000,000,000 $TSF</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Network:</span>
                    <span className="font-bold">Solana</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Buy Tax:</span>
                    <span className="font-bold text-green-400">0%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sell Tax:</span>
                    <span className="font-bold text-green-400">0%</span>
                  </div>
                  <div className="mt-6">
                    <p className="text-sm text-muted-foreground mb-2">Contract Address:</p>
                    <div className="flex items-center space-x-2 bg-secondary/50 p-2 rounded">
                      <code className="text-xs flex-1 truncate">{contractAddress}</code>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={copyToClipboard}
                        className="h-6 w-6 p-0"
                      >
                        {copied ? <CheckCircle className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>


          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 gold-text">
            The Master Plan
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                phase: "Phase 1",
                title: "The Awakening",
                items: ["Token Launch", "Community Building", "Social Media Presence", "Initial Marketing Campaign"]
              },
              {
                phase: "Phase 2",
                title: "Expanding the Territory",
                items: ["CoinGecko & CoinMarketCap Listings", "Influencer Partnerships", "Meme Contest & Community Events", "First Exchange Listings"]
              },
              {
                phase: "Phase 3",
                title: "The Empire Strikes",
                items: ["Major CEX Listings", "NFT Collection Launch", "Stickfather Merchandise", "Gaming Integration"]
              },
              {
                phase: "Phase 4",
                title: "Legacy of the Don",
                items: ["Stickfather DAO", "Cross-chain Expansion", "Metaverse Presence", "Charitable Initiatives"]
              }
            ].map((roadmapItem, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm border-border shadow-mafia hover-glow">
                <CardHeader>
                  <Badge variant="outline" className="w-fit border-primary text-primary">
                    {roadmapItem.phase}
                  </Badge>
                  <CardTitle className="text-xl gold-text">{roadmapItem.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {roadmapItem.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-sm flex items-start">
                        <span className="text-primary mr-2">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-center text-lg italic text-muted-foreground mt-12">
            "Every empire starts with a single stick... and a dream."
          </p>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-20 px-4 bg-secondary/20">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 gold-text">
            Join The Family
          </h2>
          <p className="text-lg mb-12 text-muted-foreground">
            The Stickfather's family is built on loyalty, respect, and shared prosperity. 
            When you join us, you're not just buying a token - you're becoming part of a legacy.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Button 
              variant="outline" 
              size="lg" 
              className="h-20 flex flex-col items-center space-y-2 hover-glow border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Twitter className="h-6 w-6" />
              <span>Twitter</span>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="h-20 flex flex-col items-center space-y-2 hover-glow border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Send className="h-6 w-6" />
              <span>Telegram</span>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="h-20 flex flex-col items-center space-y-2 hover-glow border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <BarChart3 className="h-6 w-6" />
              <span>DexScreener</span>
            </Button>
          </div>

          <Card className="bg-card/50 backdrop-blur-sm border-border shadow-mafia">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 gold-text">Our Code</h3>
              <ul className="text-left space-y-2 mb-6">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Loyalty to the community above all
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Respect for every holder, big or small
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Transparency in all operations
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Fun and memes are mandatory
                </li>
              </ul>
              <p className="text-lg italic text-muted-foreground">
                "A family that memes together, moons together."
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 gold-text">
            Ready to Join the Family?
          </h2>
          <p className="text-lg mb-8 text-muted-foreground">
            The Stickfather is always looking for loyal soldiers who understand the value of diamond hands 
            and the power of community.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground hover-glow text-2xl px-12 py-6">
            BUY $TSF NOW
          </Button>
          <p className="text-sm text-muted-foreground mt-6">
            Remember: This is not financial advice. The Stickfather's offers are for entertainment purposes only. 
            Always DYOR (Do Your Own Research) before making any investment decisions.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border bg-secondary/20">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <img src={logoImage} alt="The Stickfather" className="h-6 w-6" />
            <span className="text-lg font-bold gold-text">The Stickfather</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 The Stickfather. All rights reserved. Don of the Blockchain.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

