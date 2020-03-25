import React from "react";
import { SearchMenu } from "./searchMenu";
import { PathwayBrowseImages } from "./pathwayBrowseImages";
import { DropdownItemProps } from "semantic-ui-react";
import { handle_api_call } from "../../../utils/request_handler";
import { urlMetadata, urlPathwayInfoData } from "../../../utils/api";
import {
	TypeInfoData,
	ROUTE_ERROR,
	TypeTumorLists
} from "../../../utils/constants";
import { browserHistory } from "../../../utils/browser_history";

export interface SearchPageState {
	pathwayOptions: DropdownItemProps[];
	tumorOptions: DropdownItemProps[];
	barplotOptions: TypeInfoData[];
	is_fetching_data: boolean;
	tumorType: TypeTumorLists;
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
			tumorType: "BRCA",
			pathwayId: ""
		};
	}

	componentDidMount() {
		handle_api_call(urlMetadata()).then(response =>
			this.setState({
				pathwayOptions: response.data["pathways"],
				tumorOptions: response.data["tumors"]
			})
		);
	}

	call_backend_urlPathwayInfoData = (
		pathwayId: string,
		tumorType: TypeTumorLists
	) => {
		this.setState({
			is_fetching_data: true,
			tumorType: tumorType,
			pathwayId: pathwayId
		});
		handle_api_call(urlPathwayInfoData(pathwayId, tumorType))
			.then(response =>
				this.setState({
					barplotOptions: response.data
				})
			)
			.catch(_ => browserHistory.push(ROUTE_ERROR))
			.finally(() => this.setState({ is_fetching_data: false }));
	};

	render() {
		return (
			<>
				<SearchMenu
					{...this.state}
					call_backend={this.call_backend_urlPathwayInfoData}
				/>
				{this.state.barplotOptions.length > 0 ? (
					<PathwayBrowseImages
						options={this.state.barplotOptions}
						{...this.state}
					/>
				) : null}
			</>
		);
	}
}
