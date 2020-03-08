import React, { Component } from "react";
import { DropdownItemProps, Dimmer, Loader, Grid } from "semantic-ui-react";

import { HeatMap } from "../plots/plot_heatmap";
import { ComparisonDropdown } from "../components/dropdown";
import { handle_api_call } from "../../utils/request_handler";
import { urlComparisionData, routeInfo } from "../../utils/api";
import {
	TypeComparisionData,
	OPTIONS,
	ROUTE_ERROR
} from "../../utils/constants";

import { browserHistory } from "../../utils/browser_history";

interface State {
	is_fetching_data_comparision: boolean;
	is_generating_image: boolean;
	data_comparision: TypeComparisionData;
	currentOption: DropdownItemProps;
}

export class Home extends Component<{}, State> {
	constructor() {
		super({});

		this.state = {
			is_fetching_data_comparision: false,
			is_generating_image: false,
			data_comparision: {
				columns: [],
				values: [],
				index: [],
				kegg_id: []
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
		handle_api_call(urlComparisionData(this.state.currentOption.key))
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
				<Dimmer active={this.state.is_generating_image} page>
					<Loader indeterminate>
						Generating Image, takes upto 30 seconds
					</Loader>
				</Dimmer>

				<Grid.Row centered>
					<Grid.Column computer={8} mobile={15} textAlign="center">
						<ComparisonDropdown
							{...this.state}
							update_currentOption={this.update_currentOption}
						/>
					</Grid.Column>
				</Grid.Row>
				<Grid.Row centered>
					<Grid.Column widescreen={12} tablet={15}>
						<HeatMap
							{...this.state}
							updateImageUrl={(
								pathwayId: string,
								tumorType: string
							) =>
								browserHistory.push(
									routeInfo(
										this.state.currentOption.key,
										pathwayId,
										tumorType
									)
								)
							}
							update_image_is_generating={val =>
								this.setState({
									is_generating_image: val
								})
							}
						/>
					</Grid.Column>
				</Grid.Row>
			</>
		);
	}
}
