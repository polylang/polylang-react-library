/**
 * Polylang pictogram.
 */

/**
 * WordPress dependencies
 */
import { SVG, Path } from '@wordpress/primitives';

const isPrimitivesComponents = 'undefined' !== typeof wp.primitives;

const polylangPictogram = isPrimitivesComponents ? (
	<SVG
		width="24"
		height="24"
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="currentColor"
	>
		<Path
			fillRule="evenodd"
			d="M14 24a12 12 0 0 1 0-24zm0-20a8 8 0 0 0 0 16z"
		/>
		<Path d="M14 4v10.317L14.005 20q.37-.001.734-.034a8 8 0 0 0 6.48-4.51 5.12 5.12 0 0 1-4.747-2.15 5.1 5.1 0 0 0 1.89-2.954 5.14 5.14 0 0 1 3.11 4.505 7.986 7.986 0 0 0-2.91-9.43A7.97 7.97 0 0 0 14 4m-1.079 4.452a1.698 1.698 0 1 0-3.397 0 1.698 1.698 0 1 0 3.397 0" />
	</SVG>
) : (
	'translation'
);

export default polylangPictogram;
