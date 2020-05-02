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
import { HeatMap } from "../../plots/plotHeatmap";
import {
	InterfaceFoldchangePerComparisiontype,
	InterfaceMappingGenePathways
} from "../../../utils/interfaces";

interface Props {
	data_mapGenePathway: InterfaceMappingGenePathways[];
	comparisionTypeOptions: DropdownItemProps[];
	currentComparisionTypeOption: DropdownItemProps;
	is_fetching_data_foldchangePerComparisiontype: boolean;
	update_comparisionTypeOption: (value: string) => void;
	data_heatmap: InterfaceFoldchangePerComparisiontype;
	is_fetching_data_exp: boolean;
	handle_heatmapClick: (pathwayId: string, tumorType: string) => void;
}

export const HeatMapMenu = (props: Props) => {
	const [toFilterGenes, toggleToFilterGenes] = useState(false);
	const [currentGeneOption, updateCurrentGeneOption] = useState(
		props.data_mapGenePathway[0]
	);

	let data = toFilterGenes
		? {
				pathways: props.data_heatmap.pathways,
				tumorTypes: props.data_heatmap.tumorTypes.filter((_, index) =>
					currentGeneOption.data.includes(index)
				),
				keggIds: props.data_heatmap.keggIds.filter((_, index) =>
					currentGeneOption.data.includes(index)
				),
				foldChangeValues: props.data_heatmap.foldChangeValues.filter(
					(_, index) => currentGeneOption.data.includes(index)
				),
				tumorTypesAbbr: props.data_heatmap.tumorTypesAbbr.filter(
					(_, index) => currentGeneOption.data.includes(index)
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
						loading={
							props.is_fetching_data_foldchangePerComparisiontype
						}
						options={props.comparisionTypeOptions}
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
						onChange={() => toggleToFilterGenes(!toFilterGenes)}
					/>
				</Form.Field>
				{toFilterGenes ? (
					<Form.Field>
						<label>Select a gene</label>
						<Dropdown
							selection
							search
							options={props.data_mapGenePathway}
							defaultValue={props.data_mapGenePathway[0].value}
							onChange={(_, { value }) =>
								updateCurrentGeneOption(
									props.data_mapGenePathway.filter(
										option => option.value === value
									)[0]
								)
							}
						/>
					</Form.Field>
				) : null}
			</Form>
			<Dimmer.Dimmable dimmed={props.is_fetching_data_exp} blurring>
				<Segment>
					<Loader
						active={props.is_fetching_data_exp}
						size="massive"
					/>
					<HeatMap {...data} {...props} />
				</Segment>
			</Dimmer.Dimmable>
		</Segment>
	);
};
