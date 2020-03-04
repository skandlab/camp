import React from "react";
import Plot from "react-plotlyjs-ts";

import { bar } from "../../utils/plot.json";
import { TypeInfoData } from "../../utils/constants";

export const PlotBar = (props: TypeInfoData) => (
	<Plot
		data={[
			{
				y: props.index,
				x: props.series0_values,
				name: props.columns[0],
				...bar.data,
				marker: {
					color: "rgba(55,128,191,0.7)",
					line: {
						color: "rgba(55,128,191,1.0)",
						width: 2
					}
				}
			},
			{
				y: props.index,
				x: props.series1_values,
				name: props.columns[1],
				...bar.data,
				marker: {
					color: "rgba(219, 64, 82, 0.7)",
					line: {
						color: "rgba(219, 64, 82, 1.0)",
						width: 2
					}
				}
			}
		]}
		layout={bar.layout}
		config={bar.config}
	/>
);
