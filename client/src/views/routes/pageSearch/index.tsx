import React from "react";
import { SearchMenu } from "./searchMenu";
import { PathwayBrowseImages } from "../../styled/pathwayBrowseImages";
import { DropdownItemProps, Grid, Dimmer, Loader } from "semantic-ui-react";
import { urlMetadata, urlPathwayInfoData } from "../../../utils/api";
import { TypeInfoData, ROUTE_ERROR, OPTIONS } from "../../../utils/constants";
import { browserHistory } from "../../../utils/browser_history";
import { GridColumn } from "../../styled/gridColumn";

import axios from "axios";

export interface SearchPageState {
	pathwayOptions: DropdownItemProps[];
	tumorOptions: DropdownItemProps[];
	barplotOptions: TypeInfoData[];
	is_fetching_data: boolean;
	tumorType: string;
	pathwayId: string;
}

export class SearchPage extends React.Component<{}, SearchPageState> {
	constructor(props: {}) {
		super(props);

		this.state = {
			pathwayOptions: [],
			tumorOptions: [],
			barplotOptions: [],
			is_fetching_data: false,
			tumorType: "",
			pathwayId: ""
		};
	}

	componentDidMount() {
		axios(urlMetadata())
			.then(response =>
				this.setState({
					pathwayOptions: response.data["pathways"],
					tumorOptions: response.data["tumors"]
				})
			)
			.catch(_ => browserHistory.push(ROUTE_ERROR));
	}

	call_backend_urlPathwayInfoData = (
		pathwayId: string,
		tumorType: string
	) => {
		this.setState({
			is_fetching_data: true,
			tumorType: tumorType,
			pathwayId: pathwayId
		});
		axios(urlPathwayInfoData(pathwayId, tumorType))
			.then(response =>
				this.setState({
					barplotOptions: response.data
				})
			)
			.catch(_ => browserHistory.push(ROUTE_ERROR))
			.finally(() => this.setState({ is_fetching_data: false }));
	};

	render() {
		return this.state.pathwayOptions.length > 0 &&
			this.state.tumorOptions.length > 0 ? (
			<>
				<Grid.Row centered>
					<GridColumn>
						<SearchMenu
							{...this.state}
							call_backend={this.call_backend_urlPathwayInfoData}
						/>
					</GridColumn>
				</Grid.Row>
				{this.state.barplotOptions.length > 0 && (
					<PathwayBrowseImages
						imageData={OPTIONS}
						barPlotData={this.state.barplotOptions}
						{...this.state}
					/>
				)}
			</>
		) : (
			<Dimmer active page>
				<Loader size="big" />
			</Dimmer>
		);
	}
}
