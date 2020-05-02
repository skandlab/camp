import React, { useState } from "react";
import Plot from "react-plotlyjs-ts";

import { bar } from "./plotConfig.json";
import { BarplotColors } from "../../utils/constants";
import { Segment, Dropdown } from "semantic-ui-react";
import { InterfaceExpression } from "../../utils/interfaces";

interface Props {
	data_barplot: InterfaceExpression[];
}

export const PlotBar = (props: Props) => {
	const [currentOption, updateCurrentOption] = useState<InterfaceExpression>(
		props.data_barplot[0]
	);

	console.log(props.data_barplot);

	return (
		<Segment>
			<span style={{ margin: "0 0 14px 14px" }}>
				sort by{" "}
				<Dropdown
					inline
					icon="sort amount up"
					options={props.data_barplot}
					value={currentOption.value}
					onChange={(_, { value }) =>
						updateCurrentOption(
							props.data_barplot.filter(
								_option => _option.value === value
							)[0]
						)
					}
				/>
			</span>
			<div className="barplot">
				<Plot
					data={currentOption.expValues.map(_data => {
						return {
							..._data,
							marker: {
								color: BarplotColors[_data.name],
								line: {
									color: BarplotColors[_data.name],
									width: 1
								}
							},
							...bar.data
						};
					})}
					layout={{
						...bar.layout,
						width:
							currentOption.expValues[0].x.length *
							24 *
							currentOption.expValues.length
					}}
					config={bar.config}
				/>
			</div>
		</Segment>
	);
};
