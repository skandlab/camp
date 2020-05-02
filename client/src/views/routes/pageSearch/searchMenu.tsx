import React, { useState } from "react";
import {
	Form,
	Dropdown,
	Button,
	Segment,
	Icon,
	Header,
	DropdownItemProps
} from "semantic-ui-react";

interface Props {
	pathwayOptions: DropdownItemProps[];
	tumorOptions: DropdownItemProps[];
	currentPathwayOption: DropdownItemProps;
	currentTumorOption: DropdownItemProps;
	is_fetching_data: boolean;
	handle_submitButton: (
		currentPathwayOption: DropdownItemProps,
		currentTumorOption: DropdownItemProps
	) => void;
}

export const SearchMenu = (props: Props) => {
	const [currentPathwayOption, updatePathwayOption] = useState(
		props.currentPathwayOption
	);
	const [currentTumorOption, updateTumorOption] = useState(
		props.currentTumorOption
	);

	return (
		<Segment padded="very">
			<Header as="h3">
				<Icon name="search" />
				Browse information about a single pathway
			</Header>
			<Form>
				<Form.Field>
					<label>Select pathway</label>
					<Dropdown
						fluid
						search
						selection
						value={currentPathwayOption.value}
						options={props.pathwayOptions}
						onChange={(_, { value }) =>
							updatePathwayOption(
								props.pathwayOptions.filter(
									option => option.value === value
								)[0]
							)
						}
					/>
				</Form.Field>
				<Form.Field>
					<label>Select tumor type</label>
					<Dropdown
						fluid
						selection
						value={currentTumorOption.value}
						options={props.tumorOptions}
						onChange={(_, { options, value }) =>
							updateTumorOption(
								props.tumorOptions.filter(
									option => option.value === value
								)[0]
							)
						}
					/>
				</Form.Field>
				<Form.Field>
					<Button
						color="green"
						loading={props.is_fetching_data}
						disabled={
							currentTumorOption.length === 0 ||
							currentPathwayOption.length === 0
						}
						onClick={() =>
							props.handle_submitButton(
								currentPathwayOption,
								currentTumorOption
							)
						}
					>
						Get the information
					</Button>
				</Form.Field>
			</Form>
		</Segment>
	);
};
