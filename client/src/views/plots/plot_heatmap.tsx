import React from "react";
import { DropdownItemProps, Popup } from "semantic-ui-react";
import Plot from "react-plotlyjs-ts";

import { urlPathwayImageGenerate } from "../../utils/api";
import { handle_api_call } from "../../utils/request_handler";

import { heatmap } from "../../utils/plot.json";
import { TypeComparisionData, ROUTE_ERROR } from "../../utils/constants";
import { browserHistory } from "../../utils/browser_history";

interface Props {
	currentOption: DropdownItemProps;
	updateImageUrl: (imageUrl: string, tumorType: string) => void;
	update_image_is_generating: (data: boolean) => void;
	data_comparision: TypeComparisionData;
}

export const HeatMap = (props: Props) => (
	<Popup
		position="top right"
		trigger={
			<Plot
				data={[
					{
						x: props.data_comparision["columns"],
						y: props.data_comparision["index"],
						z: props.data_comparision["values"],
						...heatmap.data
					}
				]}
				layout={heatmap.layout}
				config={heatmap.config}
				onClick={e => {
					let pathwayId =
						props.data_comparision["kegg_id"][
							e.points[0].pointIndex[0]
						];

					let tumorType = e.points[0].x;

					props.update_image_is_generating(true);
					handle_api_call(
						urlPathwayImageGenerate(
							props.currentOption.key,
							pathwayId,
							tumorType
						)
					)
						.then(_ => props.updateImageUrl(pathwayId, tumorType))
						.catch(_ => browserHistory.push(ROUTE_ERROR))
						.finally(() => props.update_image_is_generating(false));
				}}
			/>
		}
		content="click on a square in the heatmap"
		inverted
	/>
);
