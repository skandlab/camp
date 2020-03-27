import React from "react";
import { DropdownItemProps } from "semantic-ui-react";
import Plot from "react-plotlyjs-ts";

import { heatmap } from "../../utils/plot.json";
import { TypeComparisionData, ColorScale } from "../../utils/constants";

interface Props extends TypeComparisionData {
	currentComparisionTypeOption: DropdownItemProps;
	handleHeatmapClick: (yValue: string, xValue: string) => void;
}

export const HeatMap = (props: Props) => (
	<Plot
		data={[
			{
				x: props.columns,
				y: props.index,
				z: props.values,
				text: props.abbr,
				colorscale:
					ColorScale[
						props.currentComparisionTypeOption.value as string
					],
				...heatmap.data
			}
		]}
		layout={{
			height: Math.max(400, props.index.length * 20),
			...heatmap.layout
		}}
		config={heatmap.config}
		onClick={e =>
			props.handleHeatmapClick(
				props.kegg_id[e.points[0].pointIndex[0]],
				e.points[0].x
			)
		}
	/>
);
