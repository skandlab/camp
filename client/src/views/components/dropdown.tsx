import React from "react";
import { Dropdown, DropdownItemProps, Label } from "semantic-ui-react";

import { OPTIONS } from "../../utils/constants";

interface Props {
	is_fetching_data_comparision: boolean;
	currentOption: DropdownItemProps;
	update_currentOption: (data: string) => void;
}

export const ComparisonDropdown = (props: Props) => (
	<>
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
	</>
);
