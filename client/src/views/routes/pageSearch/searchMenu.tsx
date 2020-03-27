import React, { useState } from "react";
import {
	Form,
	Dropdown,
	Grid,
	Button,
	Segment,
	Icon,
	Header
} from "semantic-ui-react";
import { SearchPageState } from ".";
import { GridColumn } from "../../designSystem/gridColumn";

interface Props extends SearchPageState {
	call_backend: (pathwayId: string, tumorType: string) => void;
}

export const SearchMenu = (props: Props) => {
	const [currentPathway, updatePathway] = useState(
		props.pathwayOptions[0].value as string
	);
	const [currentTumor, updateTumor] = useState(
		props.tumorOptions[0].value as string
	);

	return (
		<Grid.Row centered>
			<GridColumn>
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
								onClick={() =>
									props.call_backend(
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
			</GridColumn>
		</Grid.Row>
	);
};
