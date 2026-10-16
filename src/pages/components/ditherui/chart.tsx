import type * as React from "react"
import { ComponentGuide } from "@/components/component-guide"
import { Link } from "@tanstack/react-router"
import { ArrowUpRightIcon } from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { BasicBarChart } from "@/components/ditherui/basic-bar-chart"
import basicBarChartCode from "@/components/ditherui/basic-bar-chart.tsx?raw"
import { ChartStoryCard } from "@/components/ditherui/chart-story-card"
import { ChartGalleryCard } from "@/components/ditherui/chart-gallery-card"
import { CrosshatchBarChart } from "@/components/ditherui/crosshatch-bar-chart"
import crosshatchBarChartCode from "@/components/ditherui/crosshatch-bar-chart.tsx?raw"
import { DiagonalStripeBarChart } from "@/components/ditherui/diagonal-stripe-bar-chart"
import diagonalStripeBarChartCode from "@/components/ditherui/diagonal-stripe-bar-chart.tsx?raw"
import { DitherBarChart } from "@/components/ditherui/dither-bar-chart"
import ditherBarChartCode from "@/components/ditherui/dither-bar-chart.tsx?raw"
import { GradientBarChart } from "@/components/ditherui/gradient-bar-chart"
import gradientBarChartCode from "@/components/ditherui/gradient-bar-chart.tsx?raw"
import { CrosshatchAreaChart, type CrosshatchAreaDatum, type CrosshatchAreaSeries } from "@/components/ditherui/crosshatch-area-chart"
import crosshatchAreaChartCode from "@/components/ditherui/crosshatch-area-chart.tsx?raw"
import { StripedSolidBarChart, type StripedSolidBarDatum } from "@/components/ditherui/striped-solid-bar-chart"
import stripedSolidBarChartCode from "@/components/ditherui/striped-solid-bar-chart.tsx?raw"
import { DualAxisBarChart, type DualAxisBarDatum } from "@/components/ditherui/dual-axis-bar-chart"
import dualAxisBarChartCode from "@/components/ditherui/dual-axis-bar-chart.tsx?raw"
import { StripedStepAreaChart } from "@/components/ditherui/striped-step-area-chart"
import stripedStepAreaChartCode from "@/components/ditherui/striped-step-area-chart.tsx?raw"
import { LoadingBarChartCard } from "@/components/ditherui/bar-chart-skeleton"
import barChartSkeletonCode from "@/components/ditherui/bar-chart-skeleton.tsx?raw"
import { BasicPieChart, type BasicPieDatum } from "@/components/ditherui/basic-pie-chart"
import basicPieChartCode from "@/components/ditherui/basic-pie-chart.tsx?raw"
import { StepAreaChart } from "@/components/ditherui/step-area-chart"
import stepAreaChartCode from "@/components/ditherui/step-area-chart.tsx?raw"
import { LinearAreaChart } from "@/components/ditherui/linear-area-chart"
import linearAreaChartCode from "@/components/ditherui/linear-area-chart.tsx?raw"
import { Gradient3DBarChart } from "@/components/ditherui/gradient-3d-bar-chart"
import gradient3DBarChartCode from "@/components/ditherui/gradient-3d-bar-chart.tsx?raw"

const visitors = [
  { label: "Jan", value: 186 },
  { label: "Feb", value: 305 },
  { label: "Mar", value: 237 },
  { label: "Apr", value: 273 },
  { label: "May", value: 209 },
  { label: "Jun", value: 314 },
]

const traffic: CrosshatchAreaDatum[] = [
  { label: "Jan", organic: 120, paid: 60, referral: 30 },
  { label: "Feb", organic: 170, paid: 90, referral: 45 },
  { label: "Mar", organic: 150, paid: 110, referral: 60 },
  { label: "Apr", organic: 210, paid: 95, referral: 70 },
  { label: "May", organic: 190, paid: 130, referral: 85 },
  { label: "Jun", organic: 250, paid: 150, referral: 95 },
]

const trafficSeries: CrosshatchAreaSeries[] = [
  { key: "organic", label: "Organic", color: "var(--chart-1)" },
  { key: "paid", label: "Paid", color: "var(--chart-2)" },
  { key: "referral", label: "Referral", color: "var(--chart-3)" },
]

const acquisition: StripedSolidBarDatum[] = [
  { label: "Jan", striped: 120, solid: 70 },
  { label: "Feb", striped: 280, solid: 140 },
  { label: "Mar", striped: 165, solid: 95 },
  { label: "Apr", striped: 220, solid: 130 },
  { label: "May", striped: 150, solid: 85 },
  { label: "Jun", striped: 245, solid: 125 },
]

const funnel: DualAxisBarDatum[] = [
  { label: "Jan", primary: 42, secondary: 2.4 },
  { label: "Feb", primary: 58, secondary: 3.1 },
  { label: "Mar", primary: 51, secondary: 2.8 },
  { label: "Apr", primary: 69, secondary: 3.9 },
  { label: "May", primary: 63, secondary: 3.4 },
  { label: "Jun", primary: 84, secondary: 4.6 },
]

const trafficShare: BasicPieDatum[] = [
  { label: "Organic", value: 420 },
  { label: "Direct", value: 260 },
  { label: "Referral", value: 180 },
  { label: "Social", value: 120 },
  { label: "Email", value: 70 },
]

// Every bar chart takes the same `data` / `seriesLabel` / `color` / `className` props.
const barCharts = [
  {
    name: "Basic bar chart",
    filename: "components/ditherui/basic-bar-chart.tsx",
    code: basicBarChartCode,
    preview: <ChartStoryCard title="Site Visitors" description="Unique visitors per month" change={12}><BasicBarChart data={visitors} seriesLabel="Visitors" /></ChartStoryCard>,
  },
  {
    name: "Bar chart loading state",
    filename: "components/ditherui/bar-chart-skeleton.tsx",
    code: barChartSkeletonCode,
    preview: <LoadingBarChartCard data={visitors} />,
  },
  {
    name: "Diagonal stripe bar chart",
    filename: "components/ditherui/diagonal-stripe-bar-chart.tsx",
    code: diagonalStripeBarChartCode,
    preview: <ChartStoryCard title="Weekly Sessions" description="Average sessions per active user" change={7}><DiagonalStripeBarChart data={visitors} seriesLabel="Sessions" /></ChartStoryCard>,
  },
  {
    name: "Crosshatch bar chart",
    filename: "components/ditherui/crosshatch-bar-chart.tsx",
    code: crosshatchBarChartCode,
    preview: <ChartStoryCard title="Support Tickets" description="Tickets opened each month" change={-8}><CrosshatchBarChart data={visitors} seriesLabel="Tickets" /></ChartStoryCard>,
  },
  {
    name: "Striped and solid bar chart",
    filename: "components/ditherui/striped-solid-bar-chart.tsx",
    code: stripedSolidBarChartCode,
    preview: <ChartStoryCard title="User Acquisition" description="Quarterly user growth tracking" change={-15}><StripedSolidBarChart data={acquisition} /></ChartStoryCard>,
  },
  {
    name: "Dual axis bar chart",
    filename: "components/ditherui/dual-axis-bar-chart.tsx",
    code: dualAxisBarChartCode,
    preview: (
      <ChartStoryCard title="Revenue vs Conversion" description="Monthly revenue against checkout conversion" change={11}>
        <DualAxisBarChart data={funnel} formatSecondary={(v) => `${v}%`} />
      </ChartStoryCard>
    ),
  },
  {
    name: "Gradient bar chart",
    filename: "components/ditherui/gradient-bar-chart.tsx",
    code: gradientBarChartCode,
    preview: <ChartStoryCard title="Monthly Revenue" description="Recurring revenue in thousands" change={24}><GradientBarChart data={visitors} seriesLabel="Revenue" /></ChartStoryCard>,
  },
  {
    name: "3D gradient bar chart",
    filename: "components/ditherui/gradient-3d-bar-chart.tsx",
    code: gradient3DBarChartCode,
    preview: <ChartStoryCard title="App Downloads" description="New installs across both stores" change={9}><Gradient3DBarChart data={visitors} seriesLabel="Downloads" /></ChartStoryCard>,
  },
  {
    name: "Dither bar chart",
    filename: "components/ditherui/dither-bar-chart.tsx",
    code: ditherBarChartCode,
    preview: <ChartStoryCard title="API Requests" description="Requests served per month" change={5}><DitherBarChart data={visitors} seriesLabel="Requests" /></ChartStoryCard>,
  },
]

const areaCharts = [
  {
    name: "Linear area chart",
    filename: "components/ditherui/linear-area-chart.tsx",
    code: linearAreaChartCode,
    preview: (
      <ChartStoryCard title="Daily Active Users" description="Users who opened the app each month" change={14}>
        <LinearAreaChart data={visitors} seriesLabel="Users" />
      </ChartStoryCard>
    ),
  },
  {
    name: "Step area chart",
    filename: "components/ditherui/step-area-chart.tsx",
    code: stepAreaChartCode,
    preview: (
      <ChartStoryCard title="Active Subscriptions" description="Paid seats, which only change on a plan event" change={6}>
        <StepAreaChart data={visitors} seriesLabel="Subscriptions" />
      </ChartStoryCard>
    ),
  },
  {
    name: "Striped step area chart",
    filename: "components/ditherui/striped-step-area-chart.tsx",
    code: stripedStepAreaChartCode,
    preview: (
      <ChartStoryCard title="Stock on Hand" description="Units in the warehouse, updated on each restock or sale batch" change={-4}>
        <StripedStepAreaChart data={visitors} seriesLabel="Units" />
      </ChartStoryCard>
    ),
  },
  {
    name: "Crosshatch stacked area chart",
    filename: "components/ditherui/crosshatch-area-chart.tsx",
    code: crosshatchAreaChartCode,
    preview: <ChartStoryCard title="Traffic Sources" description="Visits by channel, stacked" change={18}><CrosshatchAreaChart data={traffic} series={trafficSeries} /></ChartStoryCard>,
  },
]

type GalleryProps = { charts: { name: string; filename: string; code: string; preview: React.ReactNode }[] }

function ChartGallery({ charts }: GalleryProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {charts.map((chart, index) => (
        <ChartGalleryCard key={chart.name} name={chart.name} code={chart.code} filename={chart.filename} index={index}>
          {chart.preview}
        </ChartGalleryCard>
      ))}
    </div>
  )
}

const pieCharts = [
  {
    name: "Pie chart",
    filename: "components/ditherui/basic-pie-chart.tsx",
    code: basicPieChartCode,
    preview: <BasicPieChart data={trafficShare} />,
  },
]

export const BarChartsGallery = () => <ChartGallery charts={barCharts} />
export const AreaChartsGallery = () => <ChartGallery charts={areaCharts} />
export const PieChartsGallery = () => <ChartGallery charts={pieCharts} />

export const BarChartsIntro =
  "Recharts on shadcn's chart wrapper: basic, patterned, dithered, gradient and 3D bars that grow in on mount and react to hover. Each takes the same props: data, seriesLabel, color and className; the striped and solid chart takes stripedLabel and solidLabel instead, the loading state swaps skeleton bars for the real chart once data arrives, and the dual axis chart reads its two series against a left and a right y-axis. Every demo sits in a story card (title, trend badge, description) so you can see the chart in context."
export const PieChartsIntro =
  "Pie charts that sweep in on mount: a plain pie with a legend, where hovering a slice pops it out and dims the rest. Each takes data, colors and className."
export const AreaChartsIntro =
  "A linear area chart with straight segments and a gradient fill, a step area chart that holds each value flat until the next (plain and striped), and a stacked area chart filled with a crosshatch pattern in each series' color. The stacked one takes a series list of { key, label, color } instead of one color; hover a layer and the others dim."

function SectionHeading({ title, description, to }: { title: string; description: string; to: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <Link
          to={to}
          className="inline-flex items-center gap-0.5 rounded-full border px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          Open page <ArrowUpRightIcon className="size-3" />
        </Link>
      </div>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}

export function ChartPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Chart</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-semibold tracking-tight">Chart</h1>

      <section className="space-y-6">
        <SectionHeading title="Bar charts" description={BarChartsIntro} to="/docs/components/bar-chart" />
        <BarChartsGallery />
      </section>

      <section className="space-y-6">
        <SectionHeading title="Area charts" description={AreaChartsIntro} to="/docs/components/area-chart" />
        <AreaChartsGallery />
      </section>

      <section className="space-y-6">
        <SectionHeading title="Pie charts" description={PieChartsIntro} to="/docs/components/pie-chart" />
        <PieChartsGallery />
      </section>
      <ComponentGuide slug="chart" />
    </div>
  )
}
