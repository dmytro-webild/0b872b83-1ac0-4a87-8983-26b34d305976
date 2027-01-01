import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfSlide } from "@/components/kit/launchfolioReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
import { directionsHref, emailHref, filledHours, phoneHref, todayKey, type VisitDetails } from "@/components/kit/visitDetails";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactLink = {
  label: string;
  value: string;
  href: string;
};

type ContactVisitCallingCardProps = VisitDetails & {
  titleQuiet?: string;
  title?: string;
  openTitle?: string;
  findLabel?: string;
  callLabel?: string;
  writeLabel?: string;
  links?: ContactLink[];
  imageSrc?: string;
  imageAlt?: string;
  askTime?: boolean;
  nameLabel?: string;
  emailLabel?: string;
  dayLabel?: string;
  timeLabel?: string;
  messageLabel?: string;
  submitText?: string;
  sentText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const ContactVisitCallingCard = ({
  titleQuiet = "Come by, call",
  title = "or write to me.",
  openTitle = "Studio hours",
  hours = [],
  address = "",
  phone = "",
  email = "",
  findLabel = "Find me",
  callLabel = "Call me",
  writeLabel = "Write to me",
  links = [],
  imageSrc,
  imageAlt = "",
  askTime = false,
  nameLabel = "Name",
  emailLabel = "Email",
  dayLabel = "Day",
  timeLabel = "Time",
  messageLabel = "Tell me about your project",
  submitText = "Send message",
  sentText = "Thanks, I will write back soon",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  ariaLabel,
  className,
}: ContactVisitCallingCardProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const form = useSiteForm();
  const uid = useId();
  const [minDay] = useState(todayKey);
  const rows = filledHours(hours);
  const ways = [
    { value: address, href: directionsHref(address), external: true, label: findLabel },
    { value: phone, href: phoneHref(phone), external: false, label: callLabel },
    { value: email, href: emailHref(email), external: false, label: writeLabel },
    ...links
      .filter((link) => link.value.trim() && link.href.trim())
      .map((link) => ({
        value: link.value,
        href: link.href,
        external: /^https?:\/\//.test(link.href),
        label: link.label,
      })),
  ].filter((way) => way.value.trim());
  const fields = [
    { name: "name", type: "text", label: nameLabel, autoComplete: "name", min: undefined },
    { name: "email", type: "email", label: emailLabel, autoComplete: "email", min: undefined },
    ...(askTime
      ? [
          { name: "day", type: "date", label: dayLabel, autoComplete: undefined, min: minDay },
          { name: "time", type: "time", label: timeLabel, autoComplete: undefined, min: undefined },
        ]
      : []),
  ];
  const board = rows.length > 0 || ways.length > 0;

  return (
    <section aria-label={ariaLabel ?? [titleQuiet, title].filter(Boolean).join(" ")} className={cn("relative overflow-x-clip border-b border-border py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <LaunchfolioTwoTone
          quiet={titleQuiet}
          strong={title}
          className="max-w-[16em] text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)]"
        />

        <div className={cn("mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-1 gap-2 rounded-[calc(var(--radius-card)+0.5rem)] bg-secondary p-2", board && "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]")}>
          {board && (
            <div className={cn("kit-card flex min-w-0 flex-col gap-[clamp(1.5rem,2.6vw,2.25rem)] px-[clamp(1.25rem,2.5vw,2rem)] pb-[clamp(1.5rem,2.5vw,2rem)] pt-[clamp(1rem,2vw,1.5rem)] lg:order-2", rows.length === 0 && "lg:justify-center")}>
              {ways.length > 0 && (
                <motion.div
                  initial={reduce ? false : { opacity: 0.001, rotate: 5, y: 24 }}
                  whileInView={{ opacity: 1, rotate: -4, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: slow, ease, delay: 0.15 }}
                  className={cn("relative z-10 -mx-1 flex flex-col justify-between gap-[clamp(1.25rem,2.4vw,2rem)] rounded-[var(--radius-card)] bg-deep p-[clamp(1.125rem,2vw,1.5rem)] text-deep-foreground lg:-mx-3", rows.length > 0 && "-mt-7 lg:-mt-12")}
                >
                  {imageSrc && <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="size-14 shrink-0 rounded-full bg-black object-contain p-1" />}
                  <ul className="flex flex-col gap-3">
                    {ways.map((way) => (
                      <li key={`${way.label}-${way.href}`} className="min-w-0">
                        <a href={way.href} target={way.external ? "_blank" : undefined} rel={way.external ? "noopener noreferrer" : undefined} className="group block min-w-0">
                          <p className="text-[length:var(--text-label)] font-medium leading-[1.4] text-deep-foreground/65">{way.label}</p>
                          <p className="text-[length:calc(var(--text-body-lg)*1.08)] font-medium leading-[1.3] tracking-[-0.03em] underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:decoration-current [overflow-wrap:anywhere]">{way.value}</p>
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
              {rows.length > 0 && (
                <div className="flex flex-col gap-[clamp(0.75rem,1.4vw,1.125rem)]">
                  <h3 className="text-balance text-[length:var(--text-h3)] font-medium leading-[1.15] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">{openTitle}</h3>
                  <ul className="flex flex-col">
                    {rows.map((row, index) => (
                      <motion.li key={index} {...lfSlide(index, reduce)} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-border py-2.5 last:pb-0">
                        <p className="min-w-0 text-[length:var(--text-small)] font-medium leading-[1.4] [overflow-wrap:anywhere]">{row.day}</p>
                        <p className="text-balance min-w-0 rounded-[var(--radius-button)] bg-secondary px-3 py-1.5 text-[length:var(--text-small)] font-semibold leading-[1.2] text-secondary-foreground tabular-nums [overflow-wrap:anywhere]">{row.hours}</p>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <form onSubmit={form.onSubmit} className="kit-card flex min-w-0 flex-col gap-[clamp(1.5rem,2.4vw,2rem)] p-[clamp(1.25rem,2.5vw,2rem)]">
            {form.honeypot}
            <div className="grid grid-cols-1 gap-[clamp(1.5rem,2.4vw,2rem)] sm:grid-cols-2 sm:gap-x-[var(--gap)]">
              {fields.map((field, index) => (
                <motion.div key={field.name} {...lfSlide(index, reduce)} className="flex min-w-0 flex-col gap-1">
                  <label htmlFor={`${uid}-${field.name}`} className="text-[length:var(--text-small)] font-medium leading-[1.4] text-muted-foreground [overflow-wrap:anywhere]">{field.label}</label>
                  <input id={`${uid}-${field.name}`} name={field.name} type={field.type} min={field.min} autoComplete={field.autoComplete} required disabled={form.sent} className="h-12 w-full min-w-0 appearance-none rounded-none border-0 border-b border-border bg-transparent text-[length:max(1rem,var(--text-body-lg))] text-card-foreground outline-none transition-colors duration-300 focus:border-foreground disabled:opacity-60" />
                </motion.div>
              ))}
            </div>
            <motion.div {...lfSlide(2, reduce)} className="flex min-w-0 flex-1 flex-col gap-1">
              <label htmlFor={`${uid}-message`} className="text-[length:var(--text-small)] font-medium leading-[1.4] text-muted-foreground [overflow-wrap:anywhere]">{messageLabel}</label>
              <textarea id={`${uid}-message`} name="message" required={!askTime} rows={askTime ? 3 : 5} disabled={form.sent} className="w-full min-w-0 flex-1 resize-none rounded-none border-0 border-b border-border bg-transparent py-3 text-[length:max(1rem,var(--text-body-lg))] leading-[1.4] text-card-foreground outline-none transition-colors duration-300 focus:border-foreground disabled:opacity-60" />
            </motion.div>
            <div>
              <button type="submit" disabled={form.sent || form.sending} className="btn-primary w-full max-w-full whitespace-normal disabled:cursor-default sm:w-auto">
                <p>{form.sent ? sentText : form.sending ? sendingText : form.failed ? errorText : submitText}</p>
              </button>
              <p role="status" className="sr-only">{form.sent ? sentText : form.failed ? errorText : ""}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactVisitCallingCard;
