import React from "react";
import { SearchMenu } from "./searchMenu";
import { PathwayBrowseImages } from "../../styled/pathwayBrowseImages";
import { DropdownItemProps, Grid, Dimmer, Loader } from "semantic-ui-react";
import { urlMetadata, urlPathwayInfoData } from "../../../utils/api";
import {
	TypeInfoData,
	ROUTE_ERROR,
	OPTIONS,
	ROUTE_PATHWAY_SEARCH
} from "../../../utils/constants";
import { browserHistory } from "../../../utils/browser_history";
import { GridColumn } from "../../styled/gridColumn";

import axios from "axios";
import { RouteComponentProps } from "react-router";

interface Props
	extends RouteComponentProps<{
		tumorType: string;
		pathwayId: string;
	}> {}

export interface State {
	pathwayOptions: DropdownItemProps[];
	tumorOptions: DropdownItemProps[];
	data_barplot: TypeInfoData[];
	is_fetching_data: boolean;
	currentTumorType: string;
	currentPathwayId: string;
}

const request_options = () => axios(urlMetadata());
const request_info = (pathwayId: string, tumorType: string) =>
	axios(urlPathwayInfoData(pathwayId, tumorType));

export class SearchPage extends React.Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			pathwayOptions: [],
			tumorOptions: [],
			data_barplot: [],
			is_fetching_data: false,
			currentTumorType: "",
			currentPathwayId: ""
		};
	}

	// for window.scrollby
	imageRef = React.createRef<HTMLDivElement>();

	componentDidMount() {
		// get data
		let { pathwayId, tumorType } = this.props.match.params;

		let axios_request_array = [];
		axios_request_array.push(request_options());
		if (pathwayId !== undefined && tumorType !== undefined) {
			axios_request_array.push(request_info(pathwayId, tumorType));
		} else {
			pathwayId = "";
			tumorType = "";
		}

		axios
			.all(axios_request_array)
			.then(resp =>
				this.setState({
					pathwayOptions: resp[0].data["pathways"],
					tumorOptions: resp[0].data["tumors"],
					is_fetching_data: false,
					// only if pathwayId and tumorType present on url
					data_barplot:
						pathwayId !== "" && tumorType !== ""
							? resp[1].data
							: this.state.data_barplot,
					currentPathwayId:
						pathwayId !== ""
							? pathwayId
							: this.state.currentPathwayId,
					currentTumorType:
						pathwayId !== ""
							? tumorType
							: this.state.currentTumorType
				})
			)
			.catch(_ => browserHistory.push(ROUTE_ERROR));
	}

	handle_submitButton = (pathwayId: string, tumorType: string) =>
		// turn on loading
		this.setState(
			{
				is_fetching_data: true
			},
			() =>
				// get data
				request_info(pathwayId, tumorType)
					.then(response =>
						this.setState(
							{
								data_barplot: response.data,
								is_fetching_data: false,
								currentTumorType: tumorType,
								currentPathwayId: pathwayId
							},
							() => {
								// change url
								browserHistory.push(
									[
										ROUTE_PATHWAY_SEARCH,
										pathwayId,
										tumorType
									].join("/")
								);

								// scrollTo image
								this.imageRef.current &&
									window.scrollTo(
										0,
										this.imageRef.current.offsetTop
									);
							}
						)
					)
					.catch(_ => browserHistory.push(ROUTE_ERROR))
		);

	render() {
		return this.state.pathwayOptions.length > 0 &&
			this.state.tumorOptions.length > 0 ? (
			<>
				<Grid.Row centered>
					<GridColumn>
						<SearchMenu {...this.state} {...this} />
					</GridColumn>
				</Grid.Row>
				{this.state.data_barplot.length > 0 && (
					<>
						<div ref={this.imageRef} />
						<PathwayBrowseImages
							imageData={OPTIONS}
							barPlotData={this.state.data_barplot}
							tumorType={this.state.currentTumorType}
							pathwayId={this.state.currentPathwayId}
						/>
					</>
				)}
			</>
		) : (
			<Dimmer active page>
				<Loader size="big" />
			</Dimmer>
		);
	}
}
