import React from "react";
import { Segment, DropdownItemProps } from "semantic-ui-react";
import { HeatMap } from "../../plots/plot_heatmap";
import { browserHistory } from "../../../utils/browser_history";
import { routeInfo } from "../../../utils/api";
import { TypeComparision, TypeComparisionData } from "../../../utils/constants";
import { MappingPathwayGene } from "./index";

interface Props {
	data_comparision: TypeComparisionData;
	to_filter_genes: boolean;
	currentComparisionTypeOption: DropdownItemProps;
	currentGeneOption: MappingPathwayGene;
}

const filter_data = (props: Props) =>
	props.to_filter_genes
		? {
				columns: props.data_comparision.columns,
				index: props.data_comparision.index.filter((_, index) =>
					props.currentGeneOption.data.includes(index)
				),
				kegg_id: props.data_comparision.kegg_id.filter((_, index) =>
					props.currentGeneOption.data.includes(index)
				),
				values: props.data_comparision.values.filter((_, index) =>
					props.currentGeneOption.data.includes(index)
				),
				abbr: props.data_comparision.abbr.filter((_, index) =>
					props.currentGeneOption.data.includes(index)
				)
		  }
		: props.data_comparision;

export const HeatMapPlot = (props: Props) => (
	<Segment padded="very">
		<HeatMap
			{...filter_data(props)}
			{...props}
			updateImageUrl={(pathwayId: string, tumorType: string) =>
				browserHistory.push(
					routeInfo(
						props.currentComparisionTypeOption
							.value as TypeComparision,
						pathwayId,
						tumorType
					)
				)
			}
		/>
	</Segment>
);
