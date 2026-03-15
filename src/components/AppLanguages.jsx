export default function AppLenguages({ selectedLanguage }) {
    return (
        <div className="row">
            <div className="col">
                <div className="card">
                    <div className="card-body">
                        {selectedLanguage ? (
                            <>
                                <h5 className="card-title">{selectedLanguage.title}</h5>
                                <p className="card-text">{selectedLanguage.description}</p>
                            </>
                        ) : (
                            <p className="text-center">Nessun linguaggio selezionato</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}


