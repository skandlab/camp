import React from "react";
import { DropdownItemProps } from "semantic-ui-react";
import Plot from "react-plotlyjs-ts";

import { heatmap } from "../../utils/plot.json";
import { TypeComparisionData, ColorScale } from "../../utils/constants";

interface Props {
	currentOption: DropdownItemProps;
	updateImageUrl: (imageUrl: string, tumorType: string) => void;
	data_comparision: TypeComparisionData;
}

export const HeatMap = (props: Props) => (
	<Plot
		data={[
			{
				x: props.data_comparision["columns"],
				y: props.data_comparision["index"],
				z: props.data_comparision["values"],
				text: props.data_comparision["abbr"],
				colorscale: ColorScale[props.currentOption.value as string],
				...heatmap.data
			}
		]}
		layout={heatmap.layout}
		config={heatmap.config}
		onClick={e =>
			props.updateImageUrl(
				props.data_comparision["kegg_id"][e.points[0].pointIndex[0]],
				e.points[0].x
			)
		}
	/>
);
