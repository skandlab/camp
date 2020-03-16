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
				...bar.data[0]
			},
			{
				y: props.index,
				x: props.series1_values,
				name: props.columns[1],
				...bar.data[1]
			}
		]}
		layout={{ ...bar.layout, height: props.series0_values.length * 16 }}
		config={bar.config}
	/>
);
