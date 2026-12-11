import type { UiCopy } from "@/lib/ui-copy";
import {
  Metric,
  MetricChange,
  MetricLabel,
  MetricValue,
} from "@/components/metrics/metric";
import { formatNumber } from "@/lib/utils";
import { InsightsData } from "@/types/metrics";

interface MetricsSummaryProps {
  summary: InsightsData["summary"];
  changes: InsightsData["changes"];
  dict: UiCopy["pages"]["insight"];
}

const MetricsSummary = ({ summary, changes, dict }: MetricsSummaryProps) => {
  return (
    <div className="relative">
      <dl className="grid grid-cols-1 md:grid-cols-2">
        <Metric className="border-b md:border-b-0 md:border-r">
          <MetricLabel>
            {dict.visitors}
            <MetricChange
              value={changes.visitors}
              compareText={dict.comparedText}
            />
          </MetricLabel>
          <MetricValue>{formatNumber(summary.visitors)}</MetricValue>
        </Metric>

        <Metric>
          <MetricLabel>
            {dict.views}
            <MetricChange
              value={changes.views}
              compareText={dict.comparedText}
            />
          </MetricLabel>
          <MetricValue>{formatNumber(summary.views)}</MetricValue>
        </Metric>
      </dl>
    </div>
  );
};

export default MetricsSummary;
