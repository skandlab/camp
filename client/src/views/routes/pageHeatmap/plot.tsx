import React from "react";
import {
	Segment,
	DropdownItemProps,
	Header,
	Icon,
	Dimmer,
	Loader
} from "semantic-ui-react";
import { HeatMap } from "../../plots/plot_heatmap";
import { TypeComparisionData } from "../../../utils/constants";
import { MappingPathwayGene } from "./index";

interface Props {
	data_heatmap: TypeComparisionData;
	to_filter_genes: boolean;
	currentComparisionTypeOption: DropdownItemProps;
	currentGeneOption: MappingPathwayGene;
	loadingHeatmap: boolean;
	handleHeatmapClick: (pathwayId: string, tumorType: string) => void;
}

const filter_data = (props: Props) =>
	props.to_filter_genes
		? {
				columns: props.data_heatmap.columns,
				index: props.data_heatmap.index.filter((_, index) =>
					props.currentGeneOption.data.includes(index)
				),
				kegg_id: props.data_heatmap.kegg_id.filter((_, index) =>
					props.currentGeneOption.data.includes(index)
				),
				values: props.data_heatmap.values.filter((_, index) =>
					props.currentGeneOption.data.includes(index)
				),
				abbr: props.data_heatmap.abbr.filter((_, index) =>
					props.currentGeneOption.data.includes(index)
				)
		  }
		: props.data_heatmap;

export const HeatMapPlot = (props: Props) => (
	<Segment padded="very">
		<Header as="h3">
			<Icon name="th" />
			<Header.Content>
				Heatmap of log<sub>2</sub> fold change
				<Header.Subheader>
					click on a square & scroll down to view pathway
				</Header.Subheader>
			</Header.Content>
		</Header>
		<Dimmer.Dimmable dimmed={props.loadingHeatmap} blurring>
			<Segment padded="very">
				<Loader active={props.loadingHeatmap} />
				<HeatMap {...filter_data(props)} {...props} />
			</Segment>
		</Dimmer.Dimmable>
	</Segment>
);
