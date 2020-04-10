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
	TypeRouterProps,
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

interface Props extends RouteComponentProps<TypeRouterProps> {}

interface State {
	/* required for intial render */
	/*
	for menu
	*/
	data_mapGenePathway: MappingPathwayGene[];
	currentComparisionTypeOption: DropdownItemProps;
	to_filter_genes: boolean;

	/*
	for heatmap
	*/
	is_fetching_data_comparision: boolean;
	data_heatmap: TypeComparisionData;

	/* on heatmap click */
	/*
	for image
	*/
	currentPathwayId: string;
	currentTumorType: string;
	loading_Heatmap: boolean;

	/*
	for barplot
	*/
	data_barplot: TypeInfoData[];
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
			data_heatmap: {
				columns: [],
				values: [],
				index: [],
				kegg_id: [],
				abbr: []
			},
			data_mapGenePathway: [],
			to_filter_genes: false,
			currentComparisionTypeOption: OPTIONS[0],
			currentPathwayId: "",
			currentTumorType: "",
			data_barplot: [],
			loading_Heatmap: false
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
			comparisionType = this.state.currentComparisionTypeOption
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
					data_barplot:
						pathwayId !== "" && tumorType !== ""
							? resp[2].data
							: this.state.data_barplot,
					currentComparisionTypeOption: comparisionTypeOption,
					currentPathwayId: pathwayId,
					currentTumorType: tumorType,
					loading_Heatmap: false,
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
	update_comparisionTypeOption = (value: string) => {
		let comparisionType = OPTIONS.filter(
			option => option.value === value
		)[0];
		this.setState(
			{
				is_fetching_data_comparision: true
			},
			() =>
				request_heatmap_data(comparisionType.value as string)
					.then(resp =>
						this.setState(
							{
								currentComparisionTypeOption: comparisionType,
								data_heatmap: resp.data,
								data_barplot: [],
								is_fetching_data_comparision: false
							},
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
	handleHeatmapClick = (pathwayId: string, tumorType: string) => {
		let comparisionType = OPTIONS.filter(
			val => val.value === this.state.currentComparisionTypeOption.value
		)[0];

		this.setState({ loading_Heatmap: true }, () =>
			request_barplot_data(
				comparisionType.value as string,
				pathwayId,
				tumorType
			).then(resp =>
				this.setState(
					{
						loading_Heatmap: false,
						data_barplot: resp.data,
						currentPathwayId: pathwayId,
						currentTumorType: tumorType
					},
					() => {
						browserHistory.push(
							routeInfo(
								this.state.currentComparisionTypeOption
									.value as string,
								pathwayId,
								tumorType
							)
						);

						this.imageRef.current &&
							window.scrollTo(0, this.imageRef.current.offsetTop);
					}
				)
			)
		);
	};

	render() {
		return this.state.data_heatmap.columns.length > 0 ? (
			<>
				<Grid.Row centered>
					<GridColumn textAlign="left">
						<HeatMapMenu
							update_comparisionTypeOption={
								this.update_comparisionTypeOption
							}
							handleHeatmapClick={this.handleHeatmapClick}
							{...this.state}
						/>
					</GridColumn>
				</Grid.Row>
				{this.state.data_barplot.length !== 0 && (
					<>
						<div ref={this.imageRef} />
						<PathwayBrowseImages
							imageData={[
								this.state.currentComparisionTypeOption
							]}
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
