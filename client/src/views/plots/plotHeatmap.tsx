import React from "react";
import { DropdownItemProps } from "semantic-ui-react";
import Plot from "react-plotlyjs-ts";

import { heatmap } from "./plotConfig.json";
import { ColorScale } from "../../utils/constants";
import { InterfaceFoldchangePerComparisiontype } from "../../utils/interfaces";

interface Props extends InterfaceFoldchangePerComparisiontype {
	currentComparisionTypeOption: DropdownItemProps;
	handle_heatmapClick: (yValue: string, xValue: string) => void;
}

export const HeatMap = (props: Props) => (
	<Plot
		data={[
			{
				x: props.tumorTypes,
				y: props.pathways,
				z: props.foldChangeValues,
				text: props.tumorTypesAbbr,
				colorscale:
					ColorScale[
						props.currentComparisionTypeOption.value as string
					],
				...heatmap.data
			}
		]}
		layout={{
			height: Math.max(400, props.pathways.length * 20),
			...heatmap.layout
		}}
		config={heatmap.config}
		onClick={e =>
			props.handle_heatmapClick(
				props.keggIds[e.points[0].pointIndex[0]],
				e.points[0].x
			)
		}
	/>
);
