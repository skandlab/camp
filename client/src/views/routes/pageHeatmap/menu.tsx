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

interface Props {
	is_fetching_data_comparision: boolean;
	data_heatmap: TypeComparisionData;
	data_mapGenePathway: MappingPathwayGene[];
	to_filter_genes: boolean;
	currentComparisionTypeOption: DropdownItemProps;
	update_comparisionTypeOption: (value: string) => void;
	toggle_toFilterGenes: () => void;
	update_geneOption: (value: string) => void;
}

export const HeatMapMenu = (props: Props) => (
	<Segment padded="very">
		<Header as="h3">
			<Icon name="search" />
			Compare fold change across pathways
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
	</Segment>
);
