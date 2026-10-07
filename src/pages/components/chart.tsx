import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { BasicBarChart } from "@/components/basic-bar-chart"
import basicBarChartCode from "@/components/basic-bar-chart.tsx?raw"
import { ChartGalleryCard } from "@/components/chart-gallery-card"
import { CrosshatchBarChart } from "@/components/crosshatch-bar-chart"
import crosshatchBarChartCode from "@/components/crosshatch-bar-chart.tsx?raw"
import { DiagonalStripeBarChart } from "@/components/diagonal-stripe-bar-chart"
import diagonalStripeBarChartCode from "@/components/diagonal-stripe-bar-chart.tsx?raw"
import { DitherBarChart } from "@/components/dither-bar-chart"
import ditherBarChartCode from "@/components/dither-bar-chart.tsx?raw"
import { Gradient3DBarChart } from "@/components/gradient-3d-bar-chart"
import gradient3DBarChartCode from "@/components/gradient-3d-bar-chart.tsx?raw"

const visitors = [
  { label: "Jan", value: 186 },
  { label: "Feb", value: 305 },
  { label: "Mar", value: 237 },
  { label: "Apr", value: 273 },
  { label: "May", value: 209 },
  { label: "Jun", value: 314 },
]

// Every chart takes the same `data` / `seriesLabel` / `color` / `className` props.
const charts = [
  {
    name: "Basic bar chart",
    filename: "components/basic-bar-chart.tsx",
    code: basicBarChartCode,
    preview: <BasicBarChart data={visitors} seriesLabel="Visitors" />,
  },
  {
    name: "Diagonal stripe bar chart",
    filename: "components/diagonal-stripe-bar-chart.tsx",
    code: diagonalStripeBarChartCode,
    preview: <DiagonalStripeBarChart data={visitors} seriesLabel="Visitors" />,
  },
  {
    name: "Crosshatch bar chart",
    filename: "components/crosshatch-bar-chart.tsx",
    code: crosshatchBarChartCode,
    preview: <CrosshatchBarChart data={visitors} seriesLabel="Visitors" />,
  },
  {
    name: "3D gradient bar chart",
    filename: "components/gradient-3d-bar-chart.tsx",
    code: gradient3DBarChartCode,
    preview: <Gradient3DBarChart data={visitors} seriesLabel="Visitors" />,
  },
  {
    name: "Dither bar chart",
    filename: "components/dither-bar-chart.tsx",
    code: ditherBarChartCode,
    preview: <DitherBarChart data={visitors} seriesLabel="Visitors" />,
  },
]

export function ChartPage() {
  return (
    <div className="space-y-8">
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

      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Chart</h1>
        <p className="max-w-2xl text-muted-foreground">
          Recharts on shadcn&apos;s chart wrapper, from a basic bar chart to patterned, dithered and 3D bars that grow in on mount and react to hover. Each takes
          the same props: <code>data</code>, <code>seriesLabel</code>, <code>color</code> and <code>className</code>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {charts.map((chart, index) => (
          <ChartGalleryCard key={chart.name} name={chart.name} code={chart.code} filename={chart.filename} index={index}>
            {chart.preview}
          </ChartGalleryCard>
        ))}
      </div>
    </div>
  )
}
