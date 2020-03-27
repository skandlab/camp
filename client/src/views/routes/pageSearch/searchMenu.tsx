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
import { TypeTumorLists } from "../../../utils/constants";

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
			<Grid.Column widescreen={10} computer={12} tablet={15}>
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
									updateTumor(value as TypeTumorLists)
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
			</Grid.Column>
		</Grid.Row>
	);
};
