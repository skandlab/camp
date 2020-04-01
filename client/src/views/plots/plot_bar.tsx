import React, { useState } from "react";
import Plot from "react-plotlyjs-ts";

import { bar } from "../../utils/plot.json";
import { TypeInfoData, BarplotColors } from "../../utils/constants";
import { Segment, Dropdown } from "semantic-ui-react";

interface Props {
	barPlotData: TypeInfoData[];
}

export const PlotBar = (props: Props) => {
	const [currentOption, updateCurrentOption] = useState(props.barPlotData[0]);

	return (
		<Segment>
			<span style={{ margin: "0 0 14px 14px" }}>
				sort by{" "}
				<Dropdown
					inline
					icon="sort amount up"
					options={props.barPlotData}
					value={currentOption.value}
					onChange={(_, { value }) =>
						updateCurrentOption(
							props.barPlotData.filter(
								_option => _option.value === value
							)[0]
						)
					}
				/>
			</span>
			<div className="barplot">
				<Plot
					data={currentOption.data.map(_data => {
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
							currentOption.data[0].x.length *
							24 *
							currentOption.data.length
					}}
					config={bar.config}
				/>
			</div>
		</Segment>
	);
};
