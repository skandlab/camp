import React from "react";
import Plot from "react-plotlyjs-ts";

import { bar } from "../../utils/plot.json";
import { TypeInfoData, BarplotColors } from "../../utils/constants";
import { Segment } from "semantic-ui-react";

interface Props extends TypeInfoData {}

export const PlotBar = (props: Props) => (
	<Segment>
		<div className="barplot">
			<Plot
				data={props.data.map(val => {
					return {
						y: val.value,
						x: props.index,
						name: val.name,
						marker: {
							color: BarplotColors[val.name]
						},
						...bar.data
					};
				})}
				layout={{
					...bar.layout,
					width: props.index.length * 32
				}}
				config={bar.config}
			/>
		</div>
	</Segment>
);
