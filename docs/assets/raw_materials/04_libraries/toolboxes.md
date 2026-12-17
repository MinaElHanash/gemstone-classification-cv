Toolbox,What It Is,Role in Our Gemstone Project

opencv-python (cv2),Computer vision and image processing library,"Opens the gemstone images, converts color formats, ignores black backgrounds, and calculates the 3D RGB color histograms."

scikit-image (skimage),Scientific image processing library,Computes the Local Binary Pattern (LBP) texture descriptor to capture surface patterns (smooth vs. faceted vs. banded).

scikit-learn (sklearn),Standard Machine Learning library,"Provides all 6 classical ML models (Random Forest, Logistic Regression, etc.), data scaling, 5-fold cross-validation, GridSearch, and accuracy/confusion-matrix scoring."

imbalanced-learn (imblearn),Extension of scikit-learn for uneven datasets,Provides SMOTE (to balance classes that have 24 vs. 44 images) and ImbPipeline (to keep SMOTE safely inside training folds so test data never leaks).

numpy,Numerical array engine,Holds images as grids of pixel numbers and stores the extracted feature tables as fast numerical matrices.

pandas,Spreadsheet/table engine,Organizes your final model results into clean tables and exports them to baseline\_ml\_results.csv.

matplotlib,Core plotting engine,"Builds the figure canvas, titles, axes, reference lines (66.9% expert / 69.4% paper), and saves high-resolution .png files."

seaborn,Statistical visualization library built on matplotlib,"Draws clean, presentation-ready bar charts for your accuracy comparison and Top-10 confused gemstone pairs."

