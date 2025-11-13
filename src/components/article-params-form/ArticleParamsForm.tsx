import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { useState, useRef, useEffect } from 'react';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Text } from 'src/ui/text';
import { useClose } from 'src/hooks/useClose';

import styles from './ArticleParamsForm.module.scss';

import {
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	ArticleStateType,
	defaultArticleState,
	OptionType,
} from 'src/constants/articleProps';
import clsx from 'clsx';

type ArticleParamsFormProps = {
	currentArticleState: ArticleStateType;
	setCurrentArticleState: (state: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
	currentArticleState,
	setCurrentArticleState,
}: ArticleParamsFormProps) => {
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	const [settingsState, setSettingsState] = useState(currentArticleState);

	const handleToggleSidebar = () => {
		setIsSidebarOpen(!isSidebarOpen);
	};

	const sidebarClass = clsx(
		styles.container,
		isSidebarOpen && styles.container_open
	);

	const handleFontFamilyChange = (fontNew: OptionType) => {
		setSettingsState({ ...settingsState, fontFamilyOption: fontNew });
	};

	const handleFontColorsChange = (fontColorNew: OptionType) => {
		setSettingsState({ ...settingsState, fontColor: fontColorNew });
	};

	const handleBackgroundColorsChange = (backgroundColorNew: OptionType) => {
		setSettingsState({ ...settingsState, backgroundColor: backgroundColorNew });
	};

	const handleFontSizeOptionsChange = (fontSizeOptionsNew: OptionType) => {
		setSettingsState({ ...settingsState, fontSizeOption: fontSizeOptionsNew });
	};

	const handleContentWidthArrChange = (contentWidthNew: OptionType) => {
		setSettingsState({ ...settingsState, contentWidth: contentWidthNew });
	};

	const sidebarRef = useRef<HTMLDivElement>(null);

	const handleApply = (event: React.FormEvent) => {
		event.preventDefault();
		setCurrentArticleState(settingsState);
	};

	const handleReset = () => {
		setSettingsState(defaultArticleState);
		setCurrentArticleState(defaultArticleState);
	};

	useEffect(() => {
		setSettingsState(currentArticleState);
	}, [currentArticleState]);

	useClose({
		isOpen: isSidebarOpen,
		onClose: () => setIsSidebarOpen(false),
		rootRef: sidebarRef,
	});

	return (
		<>
			<ArrowButton isOpen={isSidebarOpen} onClick={handleToggleSidebar} />
			<aside ref={sidebarRef} className={sidebarClass}>
				<form className={styles.form} onSubmit={handleApply}>
					<Text as='h2' uppercase weight={800} size={31}>
						ЗАДАЙТЕ ПАРАМЕТРЫ
					</Text>
					<div className={styles.paramElement}>
						<Select
							selected={settingsState.fontFamilyOption}
							options={fontFamilyOptions}
							onChange={handleFontFamilyChange}
							title='Шрифт'
						/>
					</div>
					<div className={styles.paramElement}>
						<RadioGroup
							name=''
							options={fontSizeOptions}
							selected={settingsState.fontSizeOption}
							onChange={handleFontSizeOptionsChange}
							title='Размер шрифта'
						/>
					</div>
					<div className={styles.paramElement}>
						<Select
							selected={settingsState.fontColor}
							options={fontColors}
							onChange={handleFontColorsChange}
							title='Цвет шрифта'
						/>
					</div>
					<div className={clsx(styles.paramElement, styles.line)}></div>
					<div className={styles.paramElement}>
						<Select
							selected={settingsState.backgroundColor}
							options={backgroundColors}
							onChange={handleBackgroundColorsChange}
							title='Цвет фона'
						/>
					</div>
					<div className={styles.paramElement}>
						<Select
							selected={settingsState.contentWidth}
							options={contentWidthArr}
							onChange={handleContentWidthArrChange}
							title='Ширина контента'
						/>
					</div>

					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={handleReset}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
