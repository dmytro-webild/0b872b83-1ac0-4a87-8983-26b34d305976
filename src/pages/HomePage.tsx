import HeroCardHand from "@/components/sections/hero/HeroCardHand";
import AboutPortraitHistory from "@/components/sections/about/AboutPortraitHistory";
import FeaturesToolStackList from "@/components/sections/features/FeaturesToolStackList";
import TestimonialQuoteGrid from "@/components/sections/testimonial/TestimonialQuoteGrid";
import SocialProofAvatarTicker from "@/components/sections/social-proof/SocialProofAvatarTicker";
import FaqStickyBooking from "@/components/sections/faq/FaqStickyBooking";
import ContactVisitCallingCard from "@/components/sections/contact/ContactVisitCallingCard";
import LaunchfolioLoader from "@/components/kit/LaunchfolioLoader";

export default function HomePage() {
  return (
    <>
      <LaunchfolioLoader
        name="Isaiah's team"
        role="Faith • Family • Finance"
      />

      <div id="home" data-webild-section="HeroCardHand" data-webild-section-id="HeroCardHand-1" data-section="home" data-scene>
        <HeroCardHand
          introDelay={1}
          availability="Faith • Family • Finance"
          titleQuiet="Life insurance career"
          title="with Isaiah's team."
          descriptionLead="Led by former athlete Isaiah Stein."
          description="We mentor driven people to protect families and build lasting financial strength in the life insurance industry."
          primaryButton={{
            text: "Send an inquiry",
            href: "#contact-visit-calling-card",
            avatarSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-confident-stylish-hipster-lambersexual-model-sexy-modern-man-dressed-elegant-black-suit-fashion-male-posing-studio-dark-background-looking-camera_158538-21671.jpg",
            youText: "Isaiah Stein, Team Leader"
          }}
          images={[
            {
              src: "https://img.b2bpic.net/free-photo/senior-people-reading-retirement-plan-contract-terms-with-broker_482257-100599.jpg",
              alt: "hands signing business document"
            },
            {
              src: "https://img.b2bpic.net/free-photo/handshake_1160-33.jpg",
              alt: "close up of a handshake"
            },
            {
              src: "https://img.b2bpic.net/free-photo/gold-coins-stacked-with-rising-financial-chart-dark-background_84443-91487.jpg",
              alt: "gold coins with financial chart"
            },
            {
              src: "https://img.b2bpic.net/free-photo/gold-coins-stacked-with-rising-financial-chart-dark-background_84443-91487.jpg",
              alt: "gold coins with financial chart"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutPortraitHistory" data-webild-section-id="AboutPortraitHistory-1" data-section="about">
        <AboutPortraitHistory
          titleQuiet="Built on sports discipline"
          title="and family values."
          imageSrc="https://img.b2bpic.net/free-photo/gold-coins-stacked-with-rising-financial-chart-dark-background_84443-91487.jpg"
          imageAlt="gold coins with financial chart"
          name="Isaiah Stein"
          role="Team Leader, @allstarlifegroup"
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "Inquire",
              href: "#contact-visit-calling-card"
            }
          ]}
          paragraphs={[
            {
              lead: "I bring athletic discipline to insurance.",
              text: "As a husband, man of God, and former basketball athlete, I bring competitive grit to @allstarlifegroup to train aspiring leaders toward real financial independence."
            },
            {
              lead: "Faith-driven integrity shapes every move.",
              text: "Integrity and faith guide every decision we make, from the way we advise households to the standards we uphold together as a team."
            },
            {
              lead: "Family-focused support builds lasting trust.",
              text: "We protect our clients and support our agents like family, standing beside 100+ team members who have helped safeguard 5,000+ families."
            },
            {
              lead: "Financial growth follows clear leadership.",
              text: "With 50+ years of combined experience, we map out clear paths to grow your income, sharpen your habits, and build a team of your own."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesToolStackList" data-webild-section-id="FeaturesToolStackList-1" data-section="services">
        <FeaturesToolStackList
          titleQuiet="How we help"
          title="you grow."
          toolsLabel="Your agent toolkit"
          tools={[
            {
              name: "Licensing prep",
              icon: "graduation-cap"
            },
            {
              name: "Field scripts",
              icon: "file-text"
            },
            {
              name: "Sales playbooks",
              icon: "book-open"
            },
            {
              name: "Lead frameworks",
              icon: "target"
            },
            {
              name: "Policy tools",
              icon: "shield-check"
            },
            {
              name: "Goal tracking",
              icon: "trending-up"
            }
          ]}
          items={[
            {
              title: "Mentorship",
              description: "Direct coaching from Isaiah and active top producers.",
              icon: "compass"
            },
            {
              title: "Proven systems",
              description: "Step-by-step workflows designed to help you close and scale.",
              icon: "layers"
            },
            {
              title: "Community",
              description: "A supportive group of agents who share wins and stay accountable.",
              icon: "users"
            },
            {
              title: "Licensing guidance",
              description: "Clear study milestones to help you pass your state exam and start writing policies.",
              icon: "graduation-cap"
            },
            {
              title: "Presentation coaching",
              description: "Practice real conversations so you can explain coverage options to families with clarity.",
              icon: "briefcase"
            },
            {
              title: "Product fluency",
              description: "Ongoing workshops covering term, whole life, and mortgage protection essentials for everyday families.",
              icon: "shield-check"
            },
            {
              title: "Leadership pathway",
              description: "Earn the opportunity to mentor new agents and build your own producing branch.",
              icon: "award"
            }
          ]}
        />
      </div>

      <div id="testimonial-quote-grid-1" data-webild-section="TestimonialQuoteGrid" data-webild-section-id="TestimonialQuoteGrid-1" data-section="testimonial-quote-grid-1">
        <TestimonialQuoteGrid
          titleQuiet="Hear from the people"
          title="building here."
          proofLabel="100+ team members"
          items={[
            {
              quote: "Isaiah's coaching pushed me past goals I did not think I could hit.",
              highlight: "pushed me past goals",
              name: "Natalie Reid",
              role: "Top producer",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-businesswoman-looking-through-window_1262-1977.jpg",
              imageAlt: "Smiling Businesswoman Looking Through Window"
            },
            {
              quote: "I came for the income, and stayed for the accountability and culture.",
              highlight: "accountability and culture.",
              name: "Daniel Carter",
              role: "Team lead",
              imageSrc: "https://img.b2bpic.net/free-photo/full-length-portrait-young-man-jacket-posing-camera-with-broad-smile-hands-crossed-isolated-gray_171337-621.jpg",
              imageAlt: "Full-length portrait of young man in jacket posing on camera with broad smile, and hands crossed, isolated over gray"
            },
            {
              quote: "The mentorship gave me a clear plan while I still put my family first.",
              highlight: "put my family first.",
              name: "Hannah Brooks",
              role: "Licensed agent",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-confident-corporate-woman-professional-entrepreneur-smiling-cross-arms-chest-smiling-enthusiastic-standing-white-background_1258-85600.jpg",
              imageAlt: "Close up of confident corporate woman, professional entrepreneur smiling, cross arms on chest and smiling enthusiastic, standing over white background."
            },
            {
              quote: "Steady training and honest encouragement from day one.",
              name: "Andre Barnes",
              role: "Associate",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-handsome-bearded-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-6626.jpg",
              imageAlt: "Smiling handsome bearded African-American businessman in a brown classic jacket. Isolated on a dark background."
            },
            {
              quote: "Faith and financial leadership sit side by side here.",
              highlight: "Faith and financial leadership",
              name: "Imogen Foster",
              role: "Senior partner",
              imageSrc: "https://img.b2bpic.net/free-photo/fashion-portrait-young-elegant-woman_1328-4106.jpg",
              imageAlt: "Fashion portrait of young elegant woman"
            },
            {
              quote: "The step-by-step licensing guidance helped me move from my old job and protect families full time.",
              name: "Ethan Bennett",
              role: "Life insurance agent",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-man-suit-looking-camera_23-2148112202.jpg",
              imageAlt: "Smiling man in suit looking at camera "
            }
          ]}
        />
      </div>

      <div id="social-proof-avatar-ticker-1" data-webild-section="SocialProofAvatarTicker" data-webild-section-id="SocialProofAvatarTicker-1" data-section="social-proof-avatar-ticker-1">
        <SocialProofAvatarTicker
          label="100+ team members"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-sexy-handsome-fashion-businessman-model-dressed-elegant-blue-suit-posing-street-background-metrosexual_158538-10533.jpg",
              imageAlt: "Portrait of sexy handsome fashion businessman model dressed in elegant blue suit posing on street background. Metrosexual"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-business-woman-white-background-business-job_185193-110287.jpg",
              imageAlt: "Young business woman on white background business and job"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-young-businessman-walking-outdoors_171337-19893.jpg",
              imageAlt: "Handsome young businessman walking outdoors"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-5399.jpg",
              imageAlt: "Portrait of a smiling blonde businesswoman formal dressed. Isolated on a dark textured background."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-freelance-worker-wearing-eyeglasses-while-working-office_637285-2748.jpg",
              imageAlt: "Young freelance worker wearing eyeglasses while working in the office"
            }
          ]}
          logos={[
            {
              name: "All Star"
            },
            {
              name: "Premier Life"
            },
            {
              name: "Global Security"
            },
            {
              name: "Financial Growth"
            },
            {
              name: "Legacy"
            },
            {
              name: "Wealth Builders"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="FaqStickyBooking" data-webild-section-id="FaqStickyBooking-1" data-section="contact">
        <FaqStickyBooking
          titleQuiet="Common questions"
          title="from new agents"
          items={[
            {
              title: "Do I need insurance experience?",
              description: "No. We walk you through licensing and provide hands-on training from day one."
            },
            {
              title: "What does onboarding look like?",
              description: "You get a structured plan, direct mentorship, and clear milestones so you can start helping families quickly."
            },
            {
              title: "Can I start part-time?",
              description: "Yes. Many agents begin part-time while transitioning out of their current job."
            },
            {
              title: "How does licensing work if I am new?",
              description: "We guide you through the required study steps and state exam process so you never have to figure it out on your own."
            },
            {
              title: "How do I take the first step?",
              description: "Send an inquiry through the contact form below. Isaiah's team will review your message and follow up to talk through your goals."
            }
          ]}
          booking={{
            titleQuiet: "Reach out to",
            title: "Isaiah Stein.",
            description: "Team leader at Isaiah's team. Send an inquiry to ask about joining and next steps.",
            imageSrc: "https://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-thinking-about-business-while-holding-hand-chin-isolated-dark-background_613910-6615.jpg",
            imageAlt: "Confident African-American businessman in a black classic jacket, thinking about business while holding hand on chin. Isolated on a dark background.",
            cta: {
              text: "Send an inquiry",
              href: "#contact-visit-calling-card"
            }
          }}
        />
      </div>

      <div id="contact-visit-calling-card" data-webild-section="ContactVisitCallingCard" data-webild-section-id="ContactVisitCallingCard-1" data-section="contact-visit-calling-card">
        <ContactVisitCallingCard
          titleQuiet="Write to us and"
          title="join Isaiah's team."
          openTitle="Get started"
          findLabel="Find us online"
          callLabel="Call us"
          writeLabel="Write to us"
          imageAlt="Portrait of successful business man in a black suit on grey background."
          nameLabel="Your name"
          emailLabel="Your email"
          dayLabel="Day"
          timeLabel="Time"
          messageLabel="Tell us about your goals"
          submitText="Send an inquiry"
          sentText="Thanks, our team will reply soon."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          imageSrc="https://img.b2bpic.net/free-photo/portrait-successful-business-man-black-suit-grey-background_613910-2530.jpg"
          address=""
          phone=""
          email=""
          hours={[]}
          askTime={false}
        />
      </div>
    </>
  );
}
