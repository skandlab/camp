import React from "react";
import { DropdownItemProps, Responsive } from "semantic-ui-react";
import Plot from "react-plotlyjs-ts";

import { heatmap } from "./plot.json";
import { TypeComparisionData, ColorScale } from "../../utils/constants";

interface Props extends TypeComparisionData {
	currentComparisionTypeOption: DropdownItemProps;
	handleHeatmapClick: (yValue: string, xValue: string) => void;
}

export const HeatMap = (props: Props) => {
	let width = 0;

	function handleOnUpdate() {
		if (window.innerWidth <= 840) {
			width = 840;
		} else if (window.innerWidth <= 840) {
			width = window.innerWidth;
		} else {
			width = 840;
		}
	}

	return (
		<Responsive onUpdate={handleOnUpdate}>
			<Plot
				data={[
					{
						x: props.columns,
						y: props.index,
						z: props.values,
						text: props.abbr,
						colorscale:
							ColorScale[
								props.currentComparisionTypeOption
									.value as string
							],
						...heatmap.data
					}
				]}
				layout={{
					height: Math.max(400, props.index.length * 20),
					...heatmap.layout,
					width: width
				}}
				config={heatmap.config}
				onClick={e =>
					props.handleHeatmapClick(
						props.kegg_id[e.points[0].pointIndex[0]],
						e.points[0].x
					)
				}
			/>
		</Responsive>
	);
};
