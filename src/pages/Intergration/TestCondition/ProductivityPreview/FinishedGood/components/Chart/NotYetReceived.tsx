import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import { useEffect, useState } from "react";
import Table from "./Table/Table";
import {
  IProductivityReviewFinishGood,
  TABLE_NotYetBooked,
} from "../../../../../../../interface/ProductivityReview";
import ProductivityReviewApi from "../../../../../../../api/ProductivityReview/ProductivityReview";
import { ConvertDate } from "../../../../../../../utils/helper/convert";

type Props = {
  data: IProductivityReviewFinishGood[];
  Season: string;
};

const NotYetReceived = ({ Season, data }: Props) => {
  const [
    dataChartFinishedGoodByCategoryNotYetReceived,
    setDataChartFinishedGoodByCategoryNotYetReceived,
  ] = useState([]);
  const [
    dataFinishedGoodByCategoryNotYetReceived,
    setDataFinishedGoodByCategoryNotYetReceived,
  ] = useState<any>([]);

  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_NotYetBooked[0].state,
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState<number>(1);
  const [getChooseCategory, setGetChooseCategory] = useState("");

  const getFinishedGoodByCategoryNotYetReceived = async () => {
    setIsLoading(true);
    const res =
      await ProductivityReviewApi.getFinishedGoodByCategoryNotYetReceived(
        page,
        {
          Season: Season,
          Category: getChooseCategory,
          activeSort,
        }
      );
    if (res.data.status === 200) {
      setIsLoading(false);
      setDataChartFinishedGoodByCategoryNotYetReceived(
        res.data.dataChart.map(
          (item: { Category: string; Fail: number; Total: number }) => ({
            Category: item.Category,
            Fail: (item.Fail / item.Total) * 100,
            Total: 100 - (item.Fail / item.Total) * 100,
            FailRaw: item.Fail,
            TotalRaw: item.Total,
          })
        )
      );

      const transferData = res.data.dataTable.map((item: any) => {
        return {
          Article: item.Article,
          BR_Date: ConvertDate(item.BR_Date),
          Model_ID: item.Model_ID,
          Model_Name: item.Model_Name,
          FD: item.FD,
        };
      });

      if (page === 1) {
        setDataFinishedGoodByCategoryNotYetReceived(transferData);
      } else {
        setDataFinishedGoodByCategoryNotYetReceived((prev: any[]) => [
          ...prev,
          ...transferData,
        ]);
      }
    }
  };

  useEffect(() => {
    const root = am5.Root.new("chartNotYetReceived");
    (root as any)._logo?.dispose();
    root.setThemes([am5themes_Animated.new(root)]);
    const chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        layout: root.verticalLayout,
      })
    );

    const yAxis = chart.yAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: "Category",
        renderer: am5xy.AxisRendererY.new(root, {}),
      })
    );
    yAxis.data.setAll(dataChartFinishedGoodByCategoryNotYetReceived);
    const xAxis = chart.xAxes.push(
      am5xy.ValueAxis.new(root, {
        min: 0,
        max: 100,
        strictMinMax: true,
        renderer: am5xy.AxisRendererX.new(root, {}),
        numberFormat: "#'%'",
      })
    );

    xAxis.get("renderer").labels.template.set("visible", false);

    const createSeries = (
      field: string,
      name: string,
      color: string,
      rawField: string
    ) => {
      const series = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name,
          xAxis,
          yAxis,
          valueXField: field,
          categoryYField: "Category",
          stacked: true,
          tooltip: am5.Tooltip.new(root, {
            labelText: `{name}: {${rawField}}`,
          }),
        })
      );

      series.columns.template.setAll({
        fill: am5.color(color),
        stroke: am5.color(color),
        height: am5.percent(80),
        maxHeight: 16,
        tooltipText: `{name}: {${rawField}}`,
      });

      series.columns.template.events.on("click", (ev: any) => {
        const data = ev.target.dataItem?.dataContext;
        // console.log(data);
        setGetChooseCategory(data.Category);
      });

      series.bullets.push(() =>
        am5.Bullet.new(root, {
          locationX: 0.5,
          sprite: am5.Label.new(root, {
            text: ` {${rawField}}`,
            centerX: am5.p50,
            centerY: am5.p50,
            populateText: true,
            fill: am5.color(0xffffff),
          }),
        })
      );

      series.data.setAll(dataChartFinishedGoodByCategoryNotYetReceived);
    };

    createSeries("Fail", "Fail", "#d26e2a", "FailRaw");
    createSeries("Total", "Total", "#f1a78a", "TotalRaw");

    chart.appear(1000, 100);

    return () => {
      root.dispose();
    };
  }, [dataChartFinishedGoodByCategoryNotYetReceived]);

  useEffect(() => {
    getFinishedGoodByCategoryNotYetReceived();
  }, [page]);

  useEffect(() => {
    setPage(1);
    getFinishedGoodByCategoryNotYetReceived();
  }, [getChooseCategory]);

  useEffect(() => {
    setGetChooseCategory("");
    setPage(1);
    getFinishedGoodByCategoryNotYetReceived();
  }, [data, activeSort]);

  return (
    <>
      <div id="chartNotYetReceived" className="w-[100%] h-[350px]"></div>
      <Table
        header={TABLE_NotYetBooked}
        data={dataFinishedGoodByCategoryNotYetReceived}
        page={page}
        setPage={setPage as any}
        activeSort={activeSort}
        setActiveSort={setActiveSort}
        isLoading={isLoading}
      />
    </>
  );
};

export default NotYetReceived;
