import React from "react";
import {
	Grid,
	Dropdown,
	DropdownItemProps,
	Form,
	Label
} from "semantic-ui-react";

import { OPTIONS } from "../../utils/constants";

interface Props {
	is_fetching_data_comparision: boolean;
	currentOption: DropdownItemProps;
	update_currentOption: (data: string) => void;
}

export const ComparisonDropdown = (props: Props) => (
	<Grid.Row centered>
		<Grid.Column width={4}>
			<Form>
				<Form.Field inline>
					<Label pointing="right" color="black">
						Select comparision type
					</Label>
					<Dropdown
						label="Select comparision type"
						selection
						loading={props.is_fetching_data_comparision}
						options={OPTIONS}
						value={props.currentOption.value}
						onChange={(_, data) =>
							props.update_currentOption(data.value as string)
						}
					/>
				</Form.Field>
			</Form>
		</Grid.Column>
	</Grid.Row>
);
