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
	is_fetching_data: boolean;
	currentTumorType: string;
	currentPathwayId: string;
	handle_submitButton: (pathwayId: string, tumorType: string) => void;
}

export const SearchMenu = (props: Props) => {
	const [currentPathway, updatePathway] = useState(props.currentPathwayId);
	const [currentTumor, updateTumor] = useState(props.currentTumorType);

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
						value={currentPathway}
						options={props.pathwayOptions}
						onChange={(_, { value }) =>
							updatePathway(value as string)
						}
					/>
				</Form.Field>
				<Form.Field>
					<label>Select tumor type</label>
					<Dropdown
						fluid
						selection
						value={currentTumor}
						options={props.tumorOptions}
						onChange={(_, { value }) =>
							updateTumor(value as string)
						}
					/>
				</Form.Field>
				<Form.Field>
					<Button
						color="green"
						loading={props.is_fetching_data}
						disabled={currentTumor === "" || currentPathway === ""}
						onClick={() =>
							props.handle_submitButton(
								currentPathway,
								currentTumor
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
