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

export interface SearchPageState extends TypeInfoData {
	pathwayOptions: DropdownItemProps[];
	tumorOptions: DropdownItemProps[];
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
			is_fetching_data: false,
			index: [],
			data: [{ name: "", value: [] }],
			tumorType: "BRCA",
			pathwayId: ""
		};
	}

	componentWillMount() {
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
					index: response.data["index"],
					data: response.data["data"]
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
				{this.state.index.length > 0 ? (
					<PathwayBrowseImages {...this.state} />
				) : null}
			</>
		);
	}
}
