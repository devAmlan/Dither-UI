// HIRE DISABLED: the homepage "Hire me" section is switched off. To restore it, uncomment this file and the two lines in home-hero.tsx.
//
// import { motion } from "motion/react"
// import { CheckIcon } from "lucide-react"
//
// import { XProfile } from "@/lib/site-links"
// import { Button } from "@/components/ui/button"
//
// const PERKS = ["A landing page built with DitherUI for your product", "Your brand, copy and sections", "Responsive, animated and fast", "Clean React code that you own"] as const
//
// /** The custom-work offer: the library is free, building a page with it is a service. */
// export function HireSection() {
//   return (
//     <section className="mx-auto max-w-screen-2xl px-4 py-16">
//       <motion.div
//         initial={{ opacity: 0, y: 24 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         whileHover={{ y: -4 }}
//         viewport={{ once: true, margin: "-80px" }}
//         transition={{ type: "spring", stiffness: 240, damping: 26 }}
//         className="bezel-frame"
//       >
//         <div className="bezel-surface flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
//           <div className="lg:w-64 lg:shrink-0">
//             <h2 className="font-heading text-xl font-semibold">Hire me</h2>
//             <p className="mt-1 text-sm text-muted-foreground">I build your landing page.</p>
//           </div>
//           <ul className="grid flex-1 gap-3 sm:grid-cols-2">
//             {PERKS.map((perk) => (
//               <li key={perk} className="flex items-start gap-2.5 text-sm">
//                 <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-chart-1/15 text-chart-1">
//                   <CheckIcon className="size-3" />
//                 </span>
//                 {perk}
//               </li>
//             ))}
//           </ul>
//           <Button asChild variant="outline" className="h-10 lg:w-48 lg:shrink-0">
//             <a href={XProfile.url} target="_blank" rel="noopener noreferrer">
//               Message me on X
//             </a>
//           </Button>
//         </div>
//       </motion.div>
//     </section>
//   )
// }
