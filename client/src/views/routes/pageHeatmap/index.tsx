import React, { Component } from "react";
import { DropdownItemProps, Grid, Loader, Dimmer } from "semantic-ui-react";

import {
	urlComparisionData,
	urlPathwayGene,
	routeInfo,
	urlPathwayCompareInfoData
} from "../../../utils/api";
import {
	TypeComparisionData,
	OPTIONS,
	ROUTE_ERROR,
	ROUTE_HEATMAP,
	TypeInfoData,
	TypeComparision
} from "../../../utils/constants";

import { browserHistory } from "../../../utils/browser_history";
import { HeatMapMenu } from "./menu";
import { RouteComponentProps } from "react-router";
import axios from "axios";
import { GridColumn } from "../../styled/gridColumn";
import { PathwayBrowseImages } from "../../styled/pathwayBrowseImages";

export interface MappingPathwayGene extends DropdownItemProps {
	data: number[];
}

interface Props
	extends RouteComponentProps<{
		comparisionType: TypeComparision;
		tumorType: string;
		pathwayId: string;
	}> {}

interface State {
	/* required for intial render */
	/*
	for menu
	*/
	data_mapGenePathway: MappingPathwayGene[];
	currentComparisionOption: DropdownItemProps;

	/*
	for heatmap
	*/
	is_fetching_data_comparision: boolean;
	data_heatmap: TypeComparisionData;

	/* on heatmap click */
	/*
	for image
	*/
	data_barplot: TypeInfoData[];
	currentPathwayId: string;
	currentTumorType: string;
	is_loading_heatmap: boolean;
}

const request_mapping_gene_pathway_data = () => axios.request(urlPathwayGene());
const request_heatmap_data = (comparisionTypeValue: string) =>
	axios.request(urlComparisionData(comparisionTypeValue));
const request_barplot_data = (
	comparisionType: string,
	pathwayId: string,
	tumorType: string
) =>
	axios(
		urlPathwayCompareInfoData({
			comparisionType: comparisionType,
			pathwayId: pathwayId,
			tumorType: tumorType
		})
	);

export class HeatMapPage extends Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			is_fetching_data_comparision: false,
			is_loading_heatmap: false,
			data_heatmap: {
				columns: [],
				values: [],
				index: [],
				kegg_id: [],
				abbr: []
			},
			data_mapGenePathway: [],
			data_barplot: [],
			currentComparisionOption: OPTIONS[0],
			currentPathwayId: "",
			currentTumorType: ""
		};
	}

	// for window.scrollby
	imageRef = React.createRef<HTMLDivElement>();

	/*
	 * get data for mapping genes to pathways
	 * get heatmap data for each comparision type
	 * update default filtergene to first data in response
	 */
	componentDidMount() {
		// get data
		let { comparisionType, pathwayId, tumorType } = this.props.match.params;
		if (comparisionType === undefined) {
			comparisionType = this.state.currentComparisionOption
				.value as TypeComparision;
		}

		let comparisionTypeOption = OPTIONS.filter(
			val => val.value === comparisionType
		)[0];

		let axios_request_array = [];
		axios_request_array.push(request_mapping_gene_pathway_data());
		axios_request_array.push(request_heatmap_data(comparisionType));
		if (pathwayId !== undefined && tumorType !== undefined) {
			axios_request_array.push(
				request_barplot_data(comparisionType, pathwayId, tumorType)
			);
		} else {
			pathwayId = "";
			tumorType = "";
		}

		axios
			.all(axios_request_array)
			.then(resp =>
				this.setState({
					data_mapGenePathway: resp[0].data,
					data_heatmap: resp[1].data,
					// only if pathwayId and tumorType present on url
					data_barplot:
						pathwayId !== "" && tumorType !== ""
							? resp[2].data
							: this.state.data_barplot,
					currentComparisionOption: comparisionTypeOption,
					currentPathwayId: pathwayId,
					currentTumorType: tumorType,
					is_loading_heatmap: false,
					is_fetching_data_comparision: false
				})
			)
			.catch(_ => browserHistory.push(ROUTE_ERROR));
	}

	/**
	 * update the current `comparision` type changes
	 *
	 * update current `comparision type`
	 * get new comparision data
	 */
	update_comparisionOption = (value: string) => {
		let comparisionType = OPTIONS.filter(
			option => option.value === value
		)[0];

		// turn on loading
		this.setState(
			{
				is_fetching_data_comparision: true
			},
			() =>
				// get comparision data
				request_heatmap_data(comparisionType.value as string)
					.then(resp =>
						// update state
						this.setState(
							{
								currentComparisionOption: comparisionType,
								data_heatmap: resp.data,
								data_barplot: [],
								is_fetching_data_comparision: false
							},
							// change url
							() =>
								browserHistory.push(
									(ROUTE_HEATMAP +
										"/" +
										comparisionType.value) as string
								)
						)
					)
					.catch(_ => browserHistory.push(ROUTE_ERROR))
		);
	};

	/**
	 * when heatmap is click
	 *
	 * turn on loading
	 * get barplot data, update state for image url
	 * change route
	 */
	handle_heatmapClick = (pathwayId: string, tumorType: string) => {
		let comparisionType = OPTIONS.filter(
			val => val.value === this.state.currentComparisionOption.value
		)[0];

		// turn on loading
		this.setState({ is_loading_heatmap: true }, () =>
			// get barplot data
			request_barplot_data(
				comparisionType.value as string,
				pathwayId,
				tumorType
			)
				.then(resp =>
					// update state for image url
					// turn off loading
					this.setState(
						{
							is_loading_heatmap: false,
							data_barplot: resp.data,
							currentPathwayId: pathwayId,
							currentTumorType: tumorType
						},
						() => {
							// change url
							browserHistory.push(
								routeInfo(
									this.state.currentComparisionOption
										.value as string,
									pathwayId,
									tumorType
								)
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
	};

	render() {
		return this.state.data_heatmap.columns.length > 0 ? (
			<>
				<Grid.Row centered>
					<GridColumn textAlign="left">
						<HeatMapMenu {...this.state} {...this} />
					</GridColumn>
				</Grid.Row>
				{this.state.data_barplot.length !== 0 && (
					<>
						<div ref={this.imageRef} />
						<PathwayBrowseImages
							imageData={[this.state.currentComparisionOption]}
							barPlotData={this.state.data_barplot}
							pathwayId={this.state.currentPathwayId}
							tumorType={this.state.currentTumorType}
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
