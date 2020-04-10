import React from "react";
import {
	Segment,
	Form,
	Dropdown,
	Checkbox,
	DropdownItemProps,
	Header,
	Icon
} from "semantic-ui-react";
import { OPTIONS, TypeComparisionData } from "../../../utils/constants";
import { MappingPathwayGene } from "./index";
import { HeatMapPlot } from "./plot";

interface Props {
	is_fetching_data_comparision: boolean;
	data_heatmap: TypeComparisionData;
	data_mapGenePathway: MappingPathwayGene[];
	to_filter_genes: boolean;
	currentComparisionTypeOption: DropdownItemProps;
	currentGeneOption: MappingPathwayGene;
	loadingHeatmap: boolean;
	update_comparisionTypeOption: (value: string) => void;
	toggle_toFilterGenes: () => void;
	update_geneOption: (value: string) => void;
	handleHeatmapClick: (pathwayId: string, tumorType: string) => void;
}

export const HeatMapMenu = (props: Props) => (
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
						props.update_comparisionTypeOption(data.value as string)
					}
				/>
			</Form.Field>
			<Form.Field>
				<Checkbox
					label="Filter pathways in which a gene appears"
					onChange={() => props.toggle_toFilterGenes()}
				/>
			</Form.Field>
			{props.to_filter_genes ? (
				<Form.Field>
					<label>Select a gene</label>
					<Dropdown
						selection
						search
						options={props.data_mapGenePathway}
						defaultValue={props.data_mapGenePathway[0].value}
						onChange={(_, { value }) =>
							props.update_geneOption(value as string)
						}
					/>
				</Form.Field>
			) : null}
		</Form>
		<HeatMapPlot {...props} handleHeatmapClick={props.handleHeatmapClick} />
	</Segment>
);
