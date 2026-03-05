"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import AboutMetric from '@/components/sections/about/AboutMetric';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Axe, Flame, Fish, Hammer, Leaf, Gamepad2, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="compact"
      sizing="largeSmallSizeLargeTitles"
      background="circleGradient"
      cardStyle="subtle-shadow"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="WildCraft"
          navItems={[
            { name: "Play Now", id: "hero" },
            { name: "Features", id: "features" },
            { name: "Activities", id: "activities" },
            { name: "Community", id: "testimonials" },
            { name: "FAQ", id: "faq" },
          ]}
          bottomLeftText="Free Online Survival Game"
          bottomRightText="play@wildcraft.game"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Welcome to WildCraft: Your Ultimate Survival Adventure"
          description="Explore infinite wilderness, build shelters, craft weapons, and survive in a completely free online nature survival game. Chop trees, start campfires, fish in pristine waters, construct forts, and hunt with custom-built crossbows. Everything is possible in your outdoor adventure."
          tag="Free to Play"
          tagIcon={Leaf}
          background={{ variant: "sparkles-gradient" }}
          buttons={[
            { text: "Play Now", href: "https://wildcraft-game.example.com" },
            { text: "Watch Trailer", href: "https://youtube.com/wildcraft-trailer" },
          ]}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-breathtaking-wilderness-landscape-with-1772728275589-5233e3eb.png?_wi=1",              imageAlt: "Breathtaking forest landscape in WildCraft"},
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-side-view-game-interface-showing-a-cha-1772728276030-9c0472f1.png?_wi=1",              imageAlt: "Player chopping trees for resources"},
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-cozy-campfire-scene-in-a-forest-cleari-1772728276403-f3393e6a.png",              imageAlt: "Glowing campfire in the wilderness"},
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-player-character-fishing-by-a-pristine-1772728276438-575a9263.png",              imageAlt: "Fishing at a pristine mountain lake"},
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-player-built-wooden-fort-or-cabin-in-a-1772728277150-a7fba8f9.png?_wi=1",              imageAlt: "Custom-built wooden fort in the forest"},
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-detailed-inventory-screen-showing-a-cr-1772728276461-3985e33b.png?_wi=1",              imageAlt: "Crafted crossbow with arrows in inventory"},
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNine
          title="Core Gameplay Features"
          description="Master the wilderness with diverse survival mechanics and endless creative possibilities."
          tag="Survival Mechanics"
          tagIcon={Gamepad2}
          features={[
            {
              id: 1,
              title: "Harvest & Craft",              description: "Chop trees for wood, collect stones and resources, then craft essential tools and weapons. Everything you gather becomes building blocks for your survival empire.",              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-side-view-game-interface-showing-a-cha-1772728276030-9c0472f1.png?_wi=2"},
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-detailed-inventory-screen-showing-a-cr-1772728276461-3985e33b.png?_wi=2"},
            },
            {
              id: 2,
              title: "Build & Customize",              description: "Design and construct elaborate forts, cabins, and bases using your harvested materials. Express your creativity with unlimited building possibilities.",              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-player-built-wooden-fort-or-cabin-in-a-1772728277150-a7fba8f9.png?_wi=2"},
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-breathtaking-wilderness-landscape-with-1772728275589-5233e3eb.png?_wi=2"},
            },
            {
              id: 3,
              title: "Hunt & Survive",              description: "Craft advanced weapons like crossbows to hunt wildlife and creatures. Stay fed and protected in the unpredictable wilderness.",              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-dramatic-game-scene-showing-a-player-f-1772728277120-2f8ad843.png"},
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-detailed-inventory-screen-showing-a-cr-1772728276461-3985e33b.png?_wi=3"},
            },
          ]}
          showStepNumbers={true}
          textboxLayout="default"
          animationType="scale-rotate"
          useInvertedBackground={false}
        />
      </div>

      <div id="activities" data-section="activities">
        <AboutMetric
          title="Immerse yourself in nature with unlimited survival activities and adventures awaiting discovery"
          metrics={[
            { icon: Axe, label: "Tree Chopping", value: "Unlimited" },
            { icon: Flame, label: "Campfires", value: "Build Daily" },
            { icon: Fish, label: "Fishing Spots", value: "100+" },
            { icon: Hammer, label: "Build Structures", value: "Infinite" },
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Join Thousands of Players in the Wilderness"
          description="Hear from passionate gamers who've discovered the freedom and adventure of WildCraft."
          tag="Player Stories"
          tagIcon={Users}
          testimonials={[
            {
              id: "1",              name: "Alex Rivera",              role: "Adventure Enthusiast",              company: "WildCraft Community",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-professional-portrait-of-a-young-gamer-1772728276046-a5d49f94.png"},
            {
              id: "2",              name: "Jordan Chen",              role: "Survival Streamer",              company: "Gaming Channel",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-portrait-of-an-enthusiastic-gamer-of-d-1772728274982-fb70a63a.png"},
            {
              id: "3",              name: "Sam McKenzie",              role: "Outdoor Lover",              company: "Nature Explorers",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-portrait-of-an-adventurous-looking-pla-1772728276162-e827fffd.png"},
            {
              id: "4",              name: "Morgan Lee",              role: "Creative Builder",              company: "WildCraft Community",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-friendly-portrait-of-a-gamer-relaxing--1772728277567-704831c8.png"},
            {
              id: "5",              name: "Taylor West",              role: "Speed Runner",              company: "Gaming Elite",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-portrait-of-an-enthusiastic-gamer-wear-1772728276075-d915ae5f.png"},
            {
              id: "6",              name: "Casey Johnson",              role: "Casual Player",              company: "WildCraft Community",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-professional-portrait-of-a-gamer-in-ca-1772728275243-3aa99654.png"},
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Everything You Need to Know"
          sideDescription="Get answers to common questions about WildCraft gameplay, features, and community."
          faqs={[
            {
              id: "1",              title: "Is WildCraft truly free to play?",              content: "Yes! WildCraft is 100% free to download and play. There are no pay-to-win mechanics. All survival features, building tools, and weapons can be obtained through gameplay. We believe in fair gaming for everyone."},
            {
              id: "2",              title: "Can I play with friends online?",              content: "Absolutely! WildCraft supports multiplayer survival servers where you can team up with friends, collaborate on building massive forts, hunt together, and share your wilderness adventures. Social gameplay features make it even more fun."},
            {
              id: "3",              title: "What platforms is WildCraft available on?",              content: "WildCraft runs on PC (Windows/Mac), PlayStation, Xbox, and mobile devices (iOS/Android). Play seamlessly across any device with cross-platform save support. Start on mobile and continue on your computer!"},
            {
              id: "4",              title: "How do I craft the crossbow?",              content: "Gather wood from chopped trees, stone from the ground, and string from animal hides. Visit the crafting station in your base and follow the crossbow recipe. Once crafted, hunt birds, bears, and other wildlife using precise aim mechanics."},
            {
              id: "5",              title: "Can I create custom game modes?",              content: "Yes! WildCraft features robust custom game creation tools. Design survival challenges, set difficulty levels, modify resource availability, and share your modes with the community. Players can rate and download your creations."},
            {
              id: "6",              title: "Is there a story or campaigns to play?",              content: "WildCraft offers optional story campaigns with unique survival objectives and narrative elements. However, you can also enjoy pure sandbox survival exploration without following any story. Choose your own adventure!"}
          ]}
          textPosition="left"
          useInvertedBackground={false}
          animationType="smooth"
          faqsAnimation="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="WildCraft"
          copyrightText="© 2025 WildCraft Studios. All rights reserved."
          columns={[
            {
              title: "Game",              items: [
                { label: "Play Now", href: "https://wildcraft-game.example.com" },
                { label: "Features", href: "#features" },
                { label: "Download", href: "https://downloads.wildcraft-game.example.com" },
                { label: "Patch Notes", href: "https://patch-notes.wildcraft-game.example.com" },
              ],
            },
            {
              title: "Community",              items: [
                { label: "Discord Server", href: "https://discord.gg/wildcraft" },
                { label: "Forums", href: "https://forums.wildcraft-game.example.com" },
                { label: "Leaderboards", href: "https://leaderboards.wildcraft-game.example.com" },
                { label: "Events", href: "https://events.wildcraft-game.example.com" },
              ],
            },
            {
              title: "Support",              items: [
                { label: "Help Center", href: "https://help.wildcraft-game.example.com" },
                { label: "Report Bug", href: "https://bugs.wildcraft-game.example.com" },
                { label: "Contact Us", href: "mailto:support@wildcraft-game.example.com" },
                { label: "Privacy Policy", href: "#" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
