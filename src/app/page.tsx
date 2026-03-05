"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import AboutMetric from '@/components/sections/about/AboutMetric';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Axe, Flame, Fish, Hammer, Leaf, Gamepad2, Users, Zap, Trees, Deer, Wolf, Bird, Rabbit, Bear } from 'lucide-react';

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
            { name: "Building", id: "building" },
            { name: "Wildlife", id: "wildlife" },
            { name: "Survival", id: "survival" },
            { name: "Community", id: "testimonials" },
            { name: "FAQ", id: "faq" },
          ]}
          bottomLeftText="Free Online Survival Game"
          bottomRightText="play@wildcraft.game"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Welcome to WildCraft: Your Ultimate 1600s Survival Adventure"
          description="Immerse yourself in an authentic 17th-century wilderness ecosystem. Hunt historical game, craft period-accurate weapons and tools, build colonial-style shelters with windows and doors, sail traditional vessels, construct rope bridges, master fire-making, track and hunt wildlife, farm crops, and experience complete historical survival mechanics. Every element is grounded in 1600s era realism."
          tag="Historical Survival"
          tagIcon={Leaf}
          background={{ variant: "sparkles-gradient" }}
          buttons={[
            { text: "Play Now", href: "https://wildcraft-game.example.com" },
            { text: "Watch Trailer", href: "https://youtube.com/wildcraft-trailer" },
          ]}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-breathtaking-wilderness-landscape-with-1772728275589-5233e3eb.png?_wi=1",              imageAlt: "Breathtaking forest landscape in WildCraft"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-side-view-game-interface-showing-a-cha-1772728276030-9c0472f1.png?_wi=1",              imageAlt: "Player chopping trees for resources"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-cozy-campfire-scene-in-a-forest-cleari-1772728276403-f3393e6a.png?_wi=1",              imageAlt: "Glowing campfire in the wilderness"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-player-character-fishing-by-a-pristine-1772728276438-575a9263.png?_wi=1",              imageAlt: "Fishing at a pristine mountain lake"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-player-built-wooden-fort-or-cabin-in-a-1772728277150-a7fba8f9.png?_wi=1",              imageAlt: "Custom-built wooden fort in the forest"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-detailed-inventory-screen-showing-a-cr-1772728276461-3985e33b.png?_wi=1",              imageAlt: "Crafted crossbow with arrows in inventory"
            },
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNine
          title="Core Survival Mechanics from the 1600s Era"
          description="Master authentic historical survival with period-accurate mechanics, tools, weapons, and survival systems grounded in 17th-century realism and exploration."
          tag="Historical Gameplay"
          tagIcon={Gamepad2}
          features={[
            {
              id: 1,
              title: "Harvest & Historical Crafting",              description: "Fell trees for timber, gather stones, flint, and natural materials using period-accurate tools. Craft essential items like axes, spears, and basic tools. Progress through historical crafting tiers from stone tools to iron-forged equipment as you discover new techniques and materials.",              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-side-view-game-interface-showing-a-cha-1772728276030-9c0472f1.png?_wi=2"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-detailed-inventory-screen-showing-a-cr-1772728276461-3985e33b.png?_wi=2"
              },
            },
            {
              id: 2,
              title: "Period-Accurate Hunting & Combat",              description: "Craft bows, crossbows, and muskets using historically accurate designs. Hunt diverse wildlife including deer, boar, elk, and bears. Master tracking, stalking, and different hunting strategies. Engage in survival combat using era-authentic weapons and techniques.",              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-dramatic-game-scene-showing-a-player-f-1772728277120-2f8ad843.png"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-detailed-inventory-screen-showing-a-cr-1772728276461-3985e33b.png?_wi=3"
              },
            },
            {
              id: 3,
              title: "Navigation & Exploration",              description: "Build traditional boats and sailing vessels to navigate rivers, lakes, and coastal areas. Construct rope bridges and wooden walkways across ravines and terrain. Explore vast territories with authentic navigation challenges and environmental hazards true to the 1600s.",              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-player-built-wooden-fort-or-cabin-in-a-1772728277150-a7fba8f9.png?_wi=2"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-breathtaking-wilderness-landscape-with-1772728275589-5233e3eb.png?_wi=2"
              },
            },
          ]}
          showStepNumbers={true}
          textboxLayout="default"
          animationType="scale-rotate"
          useInvertedBackground={false}
        />
      </div>

      <div id="building" data-section="building">
        <FeatureCardNine
          title="Colonial Architecture & Advanced Building"
          description="Construct elaborate structures inspired by 17th-century colonial design. Build complete homesteads with windows, doors, storage areas, and defensive structures using historically plausible materials and methods."
          tag="Construction"
          tagIcon={Hammer}
          features={[
            {
              id: 1,
              title: "Colonial-Style House Building",              description: "Design and construct authentic colonial homesteads using hand-hewn timber and stone. Place functional windows for light and ventilation, install sturdy wooden doors, and build multiple rooms. Add fireplaces, storage rooms, and defensive structures. Create complete living spaces with period-accurate architectural details.",              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-player-built-wooden-fort-or-cabin-in-a-1772728277150-a7fba8f9.png?_wi=2"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-breathtaking-wilderness-landscape-with-1772728275589-5233e3eb.png?_wi=2"
              },
            },
            {
              id: 2,
              title: "Rope Bridges & Structural Engineering",              description: "Build authentic rope and timber bridges connecting trees and traversing ravines. Design complex multi-level structures using period-accurate engineering principles. Create safe passage routes through dangerous terrain and establish base-to-base connections across challenging landscapes.",              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-side-view-game-interface-showing-a-cha-1772728276030-9c0472f1.png?_wi=2"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-detailed-inventory-screen-showing-a-cr-1772728276461-3985e33b.png?_wi=2"
              },
            },
            {
              id: 3,
              title: "Defensive Structures & Fortifications",              description: "Build palisade walls, watchtowers, and defensive structures to protect your settlement. Construct gatehouse structures, storage houses for provisions, and workshop buildings. Design complete fortified compounds using historically inspired defensive architecture and strategic layouts.",              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-cozy-campfire-scene-in-a-forest-cleari-1772728276403-f3393e6a.png?_wi=2"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-player-character-fishing-by-a-pristine-1772728276438-575a9263.png?_wi=2"
              },
            },
          ]}
          showStepNumbers={true}
          textboxLayout="default"
          animationType="scale-rotate"
          useInvertedBackground={false}
        />
      </div>

      <div id="wildlife" data-section="wildlife">
        <AboutMetric
          title="Complete 1600s Ecosystem: Diverse Wildlife and Animals from the Historical Era"
          metrics={[
            { icon: Deer, label: "Deer Herds", value: "Huntable" },
            { icon: Bear, label: "Bears", value: "Dangerous" },
            { icon: Wolf, label: "Wolves", value: "Predators" },
            { icon: Bird, label: "Game Birds", value: "Fowl" },
            { icon: Rabbit, label: "Small Game", value: "Abundant" },
            { icon: Fish, label: "Fish Species", value: "100+" },
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="survival" data-section="survival">
        <AboutMetric
          title="Complete Historical Survival Systems: Master Every Aspect of 1600s Frontier Living"
          metrics={[
            { icon: Flame, label: "Fire Management", value: "Critical" },
            { icon: Axe, label: "Tool Crafting", value: "Advanced" },
            { icon: Trees, label: "Agriculture", value: "Farming" },
            { icon: Gamepad2, label: "Hunting Skills", value: "Master" },
            { icon: Leaf, label: "Food Preservation", value: "Smoking" },
            { icon: Zap, label: "Survival Features", value: "Complete" },
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Join Thousands of Players in Historical Wilderness"
          description="Hear from passionate gamers who've discovered authentic 1600s survival adventure in WildCraft."
          tag="Player Stories"
          tagIcon={Users}
          testimonials={[
            {
              id: "1",              name: "Alex Rivera",              role: "Adventure Enthusiast",              company: "WildCraft Community",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-professional-portrait-of-a-young-gamer-1772728276046-a5d49f94.png"
            },
            {
              id: "2",              name: "Jordan Chen",              role: "Survival Streamer",              company: "Gaming Channel",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-portrait-of-an-enthusiastic-gamer-of-d-1772728274982-fb70a63a.png"
            },
            {
              id: "3",              name: "Sam McKenzie",              role: "History Buff",              company: "History Enthusiasts",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-portrait-of-an-adventurous-looking-pla-1772728276162-e827fffd.png"
            },
            {
              id: "4",              name: "Morgan Lee",              role: "Creative Builder",              company: "WildCraft Community",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-friendly-portrait-of-a-gamer-relaxing--1772728277567-704831c8.png"
            },
            {
              id: "5",              name: "Taylor West",              role: "Survival Master",              company: "Gaming Elite",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-portrait-of-an-enthusiastic-gamer-wear-1772728276075-d915ae5f.png"
            },
            {
              id: "6",              name: "Casey Johnson",              role: "History & Gaming Fan",              company: "WildCraft Community",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AX8SFHdoBIfxOeckuVuSbkFw3z/a-professional-portrait-of-a-gamer-in-ca-1772728275243-3aa99654.png"
            },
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
          sideDescription="Get answers to common questions about WildCraft gameplay, 1600s historical mechanics, wildlife ecosystem, building systems, and complete survival features."
          faqs={[
            {
              id: "1",              title: "Is WildCraft completely free to play?",              content: "Yes! WildCraft is 100% free to download and play. There are no pay-to-win mechanics. All survival features, historical tools, weapons (bows, crossbows, muskets), boats, construction components, and animal encounters are available through pure gameplay. We believe in fair, authentic survival for everyone."
            },
            {
              id: "2",              title: "What animals can I hunt in the 1600s ecosystem?",              content: "WildCraft features a complete historical wildlife ecosystem including deer, elk, boar, bears, wolves, rabbits, game birds, and fish species. Each animal has authentic behavior patterns, hunting strategies, and provides different resources. Learn their habits to hunt effectively or avoid dangerous predators."
            },
            {
              id: "3",              title: "How do I build houses with windows and doors?",              content: "Gather timber and stone from the environment. Access your building menu and select foundation types. Place walls using your materials, then add window and door components. Windows provide light, ventilation, and views, while doors offer security and controlled access. Mix materials for unique colonial architecture."
            },
            {
              id: "4",              title: "What are the survival mechanics in WildCraft?",              content: "Experience complete historical survival including fire management and lighting, food preservation through smoking and salting, water collection and purification, shelter building for protection from elements, tool crafting from stone to iron, hunting and gathering, agriculture and farming, weather survival, disease prevention, and seasonal changes."
            },
            {
              id: "5",              title: "How do rope bridges and boat building work?",              content: "Gather logs and natural rope materials. Build rope bridges connecting trees across chasms using authentic 1600s construction methods. For boats, collect timber and pitch, construct hulls, and launch them into waterways. Different boat types offer varying speed and cargo capacity for exploration and trade."
            },
            {
              id: "6",              title: "What weapons can I craft and how do I hunt?",              content: "Craft period-accurate weapons including bows, crossbows, muskets, spears, and axes. Master hunting techniques like tracking, stalking, and timing. Different animals require different strategies. Learn animal behavior, use camouflage and wind direction, and choose appropriate weapons for each prey type."
            }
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
