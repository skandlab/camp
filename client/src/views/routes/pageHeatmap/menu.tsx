import React, { useState } from "react";
import {
	Segment,
	Form,
	Dropdown,
	Checkbox,
	DropdownItemProps,
	Header,
	Icon,
	Dimmer,
	Loader
} from "semantic-ui-react";
import { OPTIONS, TypeComparisionData } from "../../../utils/constants";
import { HeatMap } from "../../plots/plot_heatmap";
import { MappingPathwayGene } from ".";

interface Props {
	data_mapGenePathway: MappingPathwayGene[];
	currentComparisionTypeOption: DropdownItemProps;
	is_fetching_data_comparision: boolean;
	update_comparisionTypeOption: (value: string) => void;
	data_heatmap: TypeComparisionData;
	loading_Heatmap: boolean;
	handleHeatmapClick: (pathwayId: string, tumorType: string) => void;
}

interface State {
	to_filter_genes: boolean;
	is_fetching_data_comparision: boolean;
	currentGeneOption: MappingPathwayGene;
}

export const HeatMapMenu = (props: Props) => {
	const [to_filter_genes, update_to_filter_genes] = useState(false);
	const [currentGeneOption, update_currentGeneOption] = useState(
		props.data_mapGenePathway[0]
	);

	let data = to_filter_genes
		? {
				columns: props.data_heatmap.columns,
				index: props.data_heatmap.index.filter((_, index) =>
					currentGeneOption.data.includes(index)
				),
				kegg_id: props.data_heatmap.kegg_id.filter((_, index) =>
					currentGeneOption.data.includes(index)
				),
				values: props.data_heatmap.values.filter((_, index) =>
					currentGeneOption.data.includes(index)
				),
				abbr: props.data_heatmap.abbr.filter((_, index) =>
					currentGeneOption.data.includes(index)
				)
		  }
		: props.data_heatmap;

	return (
		<Segment padded="very">
			<Header as="h3">
				<Icon name="th" />
				<Header.Content>
					Compare log<sub>2</sub> fold change across pathways
					<Header.Subheader>
						click on a square & scroll down to view pathway
					</Header.Subheader>
				</Header.Content>
			</Header>
			<Form>
				<Form.Field>
					<label>Select comparision type</label>
					<Dropdown
						selection
						loading={props.is_fetching_data_comparision}
						options={OPTIONS}
						value={props.currentComparisionTypeOption.value}
						onChange={(_, data) =>
							props.update_comparisionTypeOption(
								data.value as string
							)
						}
					/>
				</Form.Field>
				<Form.Field>
					<Checkbox
						label="Filter pathways in which a gene appears"
						onChange={() =>
							to_filter_genes
								? update_to_filter_genes(false)
								: update_to_filter_genes(true)
						}
					/>
				</Form.Field>
				{to_filter_genes ? (
					<Form.Field>
						<label>Select a gene</label>
						<Dropdown
							selection
							search
							options={props.data_mapGenePathway}
							defaultValue={props.data_mapGenePathway[0].value}
							onChange={(_, { value }) =>
								update_currentGeneOption(
									props.data_mapGenePathway.filter(
										option => option.value === value
									)[0]
								)
							}
						/>
					</Form.Field>
				) : null}
			</Form>
			<Dimmer.Dimmable dimmed={props.loading_Heatmap} blurring>
				<Segment>
					<Loader active={props.loading_Heatmap} size="massive" />
					<HeatMap {...data} {...props} />
				</Segment>
			</Dimmer.Dimmable>
		</Segment>
	);
};
