import React, { Component } from "react";
import {
	DropdownItemProps,
	Grid,
	Segment,
	Label,
	Dropdown
} from "semantic-ui-react";

import { HeatMap } from "../plots/plot_heatmap";
import { handle_api_call } from "../../utils/request_handler";
import { urlComparisionData, routeInfo } from "../../utils/api";
import {
	TypeComparisionData,
	OPTIONS,
	ROUTE_ERROR,
	TypeComparision
} from "../../utils/constants";

import { browserHistory } from "../../utils/browser_history";

interface State {
	is_fetching_data_comparision: boolean;
	data_comparision: TypeComparisionData;
	currentOption: DropdownItemProps;
}

export class HeatMapPage extends Component<{}, State> {
	constructor(props: {}) {
		super(props);

		this.state = {
			is_fetching_data_comparision: false,
			data_comparision: {
				columns: [],
				values: [],
				index: [],
				kegg_id: [],
				abbr: []
			},
			currentOption: OPTIONS[0]
		};
	}

	componentDidMount() {
		this.call_backend_comparisionUrl();
	}

	/**
	 * call backend api for `comparision` data
	 */
	call_backend_comparisionUrl = () => {
		this.setState({ is_fetching_data_comparision: true });
		handle_api_call(
			urlComparisionData(this.state.currentOption.value as string)
		)
			.then(resp => this.setState({ data_comparision: resp.data }))
			.catch(_ => browserHistory.push(ROUTE_ERROR))
			.finally(() =>
				this.setState({ is_fetching_data_comparision: false })
			);
	};

	/**
	 * update the current `comparision` type
	 */
	update_currentOption = (value: string) =>
		this.setState(
			{
				currentOption: OPTIONS.filter(
					option => option.value === value
				)[0]
			},
			() => this.call_backend_comparisionUrl()
		);

	render() {
		return (
			<>
				<Grid.Row centered>
					<Grid.Column computer={8} mobile={15} textAlign="center">
						<Label pointing="right" color="teal">
							Select comparision type
						</Label>
						<Dropdown
							label="Select comparision type"
							selection
							loading={this.state.is_fetching_data_comparision}
							options={OPTIONS}
							value={this.state.currentOption.value}
							onChange={(_, data) =>
								this.update_currentOption(data.value as string)
							}
						/>
					</Grid.Column>
				</Grid.Row>
				<Grid.Row centered>
					<Grid.Column widescreen={12} tablet={15}>
						<Segment padded="very">
							<HeatMap
								{...this.state}
								updateImageUrl={(
									pathwayId: string,
									tumorType: string
								) =>
									browserHistory.push(
										routeInfo(
											this.state.currentOption
												.value as TypeComparision,
											pathwayId,
											tumorType
										)
									)
								}
							/>
						</Segment>
					</Grid.Column>
				</Grid.Row>
			</>
		);
	}
}
